import {
  buildDownloadRecord,
  extractRegistryItemName,
  parseStatsQuery,
  queryRegistryStats,
  recordDownload,
  type CloudflareRequest,
  type WorkerEnv,
  type WorkerExecutionContext,
} from "./stats.ts";

interface EdgeCache {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
}

function getDefaultCache(): EdgeCache | undefined {
  return (globalThis as { caches?: { default?: EdgeCache } }).caches?.default;
}

const STATS_CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, HEAD, OPTIONS",
};

function jsonResponse(body: unknown, status: number, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...STATS_CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

async function handleStatsRequest(
  request: Request,
  env: WorkerEnv,
  ctx: WorkerExecutionContext,
): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: STATS_CORS_HEADERS });
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse({ error: "Method not allowed." }, 405, {
      allow: "GET, HEAD, OPTIONS",
      "cache-control": "no-store",
    });
  }
  if (!env.DB) {
    return jsonResponse({ error: "Stats database is not configured." }, 503, {
      "cache-control": "no-store",
    });
  }

  const url = new URL(request.url);
  const { source, windowDays } = parseStatsQuery(url);
  const cacheKey = new Request(`${url.origin}/api/stats?source=${source}&days=${windowDays}`, {
    method: "GET",
  });
  const cache = getDefaultCache();

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) {
      if (request.method === "HEAD") {
        return new Response(null, { status: cached.status, headers: cached.headers });
      }
      return cached;
    }
  }

  try {
    const stats = await queryRegistryStats(env.DB, { source, windowDays });
    const response = jsonResponse(stats, 200, {
      "cache-control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
    });

    if (cache) {
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
    }

    if (request.method === "HEAD") {
      return new Response(null, { status: response.status, headers: response.headers });
    }
    return response;
  } catch (error) {
    console.error("[stats] Failed to query D1 stats", error);
    return jsonResponse({ error: "Unable to read download stats right now." }, 503, {
      "cache-control": "no-store",
    });
  }
}

export default {
  async fetch(
    request: CloudflareRequest,
    env: WorkerEnv,
    ctx: WorkerExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/stats") {
      return handleStatsRequest(request, env, ctx);
    }

    const response = await env.ASSETS.fetch(request);

    if (request.method === "GET" && response.status === 200 && env.DB) {
      const name = extractRegistryItemName(url.pathname);
      if (name) {
        const record = buildDownloadRecord(request, name, response.status);
        ctx.waitUntil(
          recordDownload(env.DB, record).catch((error) => {
            console.error(`[stats] Failed to record download for ${name}`, error);
          }),
        );
      }
    }

    return response;
  },
};

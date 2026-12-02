import {
  buildDownloadRecord,
  extractClientIp,
  extractRegistryItemName,
  hashDedupeKey,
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

const DEDUPE_TTL_SECONDS = 60;

async function recordDownloadWithDedupe(
  request: CloudflareRequest,
  origin: string,
  name: string,
  status: number,
  env: WorkerEnv,
): Promise<void> {
  if (!env.DB) return;
  const record = buildDownloadRecord(request, name, status);
  // Skip automated crawlers/bots to avoid noisy counts and unnecessary D1 writes.
  if (record.source === "bot") return;

  const cache = getDefaultCache();
  const clientIp = extractClientIp(request.headers);
  if (cache && clientIp) {
    const hash = await hashDedupeKey(`${clientIp}:${name}:${record.source}`);
    const dedupeKey = new Request(`${origin}/__dedupe/r/${name}/${record.source}/${hash}`, {
      method: "GET",
    });
    const existing = await cache.match(dedupeKey);
    if (existing) return;
    await cache.put(
      dedupeKey,
      new Response("1", {
        headers: { "cache-control": `public, max-age=${DEDUPE_TTL_SECONDS}` },
      }),
    );
  }

  await recordDownload(env.DB, record);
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
        ctx.waitUntil(
          recordDownloadWithDedupe(request, url.origin, name, response.status, env).catch(
            (error) => {
              console.error(`[stats] Failed to record download for ${name}`, error);
            },
          ),
        );
      }
    }

    return response;
  },
};

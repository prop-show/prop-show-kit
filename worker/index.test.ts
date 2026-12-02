import { describe, expect, it, vi } from "vite-plus/test";
import worker from "./index.ts";
import {
  buildDownloadRecord,
  classifySource,
  extractRegistryItemName,
  parseStatsQuery,
  queryRegistryStats,
  type D1Database,
  type D1PreparedStatement,
  type WorkerEnv,
  type WorkerExecutionContext,
} from "./stats.ts";

function createMockDb(
  options: {
    failBatch?: boolean;
    dailyRows?: Array<{ day: string; count: number }>;
    countryRows?: Array<{ country: string; count: number }>;
    itemRows?: Array<{
      name: string;
      total: number;
      last_window: number;
      last_7d: number;
      last_day: string | null;
    }>;
  } = {},
) {
  const queries: Array<{ sql: string; params: unknown[] }> = [];
  const batches: Array<Array<{ sql: string; params: unknown[] }>> = [];

  const db: D1Database = {
    prepare(sql: string) {
      let bound: unknown[] = [];
      const stmt: D1PreparedStatement & { _meta?: { sql: string; params: unknown[] } } = {
        bind(...values: unknown[]) {
          bound = values;
          stmt._meta = { sql, params: values };
          return stmt;
        },
        async all<T>() {
          queries.push({ sql, params: bound });
          if (sql.includes("GROUP BY day")) {
            return { results: (options.dailyRows ?? []) as T[] };
          }
          if (sql.includes("GROUP BY country")) {
            return { results: (options.countryRows ?? []) as T[] };
          }
          return { results: (options.itemRows ?? []) as T[] };
        },
        async run() {
          queries.push({ sql, params: bound });
          return { success: true };
        },
      };
      stmt._meta = { sql, params: bound };
      return stmt;
    },
    async batch<T = unknown>(statements: D1PreparedStatement[]): Promise<T[]> {
      if (options.failBatch) throw new Error("D1 write failure");
      const meta = statements.map(
        (statement) =>
          (statement as D1PreparedStatement & { _meta: { sql: string; params: unknown[] } })._meta,
      );
      batches.push(meta);
      return meta as unknown as T[];
    },
  };

  return { db, queries, batches };
}

function createExecutionContext() {
  const pending: Promise<unknown>[] = [];
  const ctx: WorkerExecutionContext = {
    waitUntil(promise) {
      pending.push(promise);
    },
  };
  return {
    ctx,
    flush: async () => {
      await Promise.all(pending);
    },
  };
}

describe("registry download tracking helpers", () => {
  it("extracts registry item names and skips index or non-registry paths", () => {
    expect(extractRegistryItemName("/r/copy.json")).toBe("copy");
    expect(extractRegistryItemName("/r/project-overview.json")).toBe("project-overview");
    expect(extractRegistryItemName("/r/UI-SDK-Button.json")).toBe("ui-sdk-button");
    expect(extractRegistryItemName("/r/registry.json")).toBeNull();
    expect(extractRegistryItemName("/r/nested/copy.json")).toBeNull();
    expect(extractRegistryItemName("/components/copy")).toBeNull();
  });

  it("classifies CLI, browser, and bot traffic", () => {
    expect(classifySource(new Headers({ "user-agent": "node" }))).toBe("cli");
    // Node.js undici fetch attaches `sec-fetch-mode: cors` automatically.
    expect(classifySource(new Headers({ "user-agent": "node", "sec-fetch-mode": "cors" }))).toBe(
      "cli",
    );
    expect(classifySource(new Headers({ "user-agent": "undici" }))).toBe("cli");
    expect(classifySource(new Headers())).toBe("cli");
    expect(
      classifySource(
        new Headers({
          "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
          "sec-fetch-mode": "navigate",
        }),
      ),
    ).toBe("browser");
    expect(classifySource(new Headers({ "sec-fetch-dest": "document" }))).toBe("browser");
    expect(classifySource(new Headers({ "user-agent": "Googlebot/2.1" }))).toBe("bot");
    expect(classifySource(new Headers({ "user-agent": "curl/8.7.1" }))).toBe("bot");
  });

  it("restricts stats query days to the 7/30/90 allowlist", () => {
    expect(parseStatsQuery(new URL("https://kit.prop.show/api/stats"))).toEqual({
      source: "cli",
      windowDays: 30,
    });
    expect(parseStatsQuery(new URL("https://kit.prop.show/api/stats?source=all&days=7"))).toEqual({
      source: "all",
      windowDays: 7,
    });
    expect(parseStatsQuery(new URL("https://kit.prop.show/api/stats?days=90"))).toEqual({
      source: "cli",
      windowDays: 90,
    });
    expect(parseStatsQuery(new URL("https://kit.prop.show/api/stats?days=14"))).toEqual({
      source: "cli",
      windowDays: 30,
    });
    expect(parseStatsQuery(new URL("https://kit.prop.show/api/stats?days=999"))).toEqual({
      source: "cli",
      windowDays: 30,
    });
  });

  it("builds a privacy-safe event record with UTC day and truncated headers", () => {
    const request = new Request("https://kit.prop.show/r/copy.json", {
      headers: {
        "user-agent": "node",
        "cf-ipcountry": "SG",
      },
    });
    const record = buildDownloadRecord(request, "copy", 200, new Date("2026-12-02T08:30:00.000Z"));
    expect(record).toEqual({
      name: "copy",
      createdAt: "2026-12-02T08:30:00.000Z",
      day: "2026-12-02",
      country: "SG",
      userAgent: "node",
      referer: null,
      source: "cli",
      status: 200,
    });
  });

  it("zero-fills the daily trend window and aggregates totals and regions", async () => {
    const { db } = createMockDb({
      dailyRows: [
        { day: "2026-11-30", count: 3 },
        { day: "2026-12-02", count: 5 },
      ],
      countryRows: [
        { country: "CN", count: 5 },
        { country: "JP", count: 3 },
      ],
      itemRows: [
        { name: "frame", total: 12, last_window: 5, last_7d: 5, last_day: "2026-12-02" },
        { name: "copy", total: 8, last_window: 3, last_7d: 3, last_day: "2026-11-30" },
      ],
    });

    const stats = await queryRegistryStats(db, {
      source: "cli",
      windowDays: 7,
      now: new Date("2026-12-02T10:00:00.000Z"),
    });

    expect(stats.totals).toEqual({
      allTime: 20,
      last30Days: 8,
      last7Days: 8,
      activeItems: 2,
    });
    expect(stats.daily).toEqual([
      { day: "2026-11-26", count: 0 },
      { day: "2026-11-27", count: 0 },
      { day: "2026-11-28", count: 0 },
      { day: "2026-11-29", count: 0 },
      { day: "2026-11-30", count: 3 },
      { day: "2026-12-01", count: 0 },
      { day: "2026-12-02", count: 5 },
    ]);
    expect(stats.countries).toEqual([
      { country: "CN", count: 5, share: 0.625 },
      { country: "JP", count: 3, share: 0.375 },
    ]);
    expect(stats.items).toHaveLength(2);
    expect(stats.items[0].name).toBe("frame");
  });
});

describe("worker fetch handler", () => {
  it("records successful GET downloads for registry items without blocking response", async () => {
    const { db, batches } = createMockDb();
    const { ctx, flush } = createExecutionContext();
    const env: WorkerEnv = {
      DB: db,
      ASSETS: {
        async fetch() {
          return new Response(JSON.stringify({ name: "copy" }), { status: 200 });
        },
      },
    };

    const response = await worker.fetch(
      new Request("https://kit.prop.show/r/copy.json", { headers: { "user-agent": "node" } }),
      env,
      ctx,
    );

    expect(response.status).toBe(200);
    await flush();
    expect(batches).toHaveLength(1);
    expect(batches[0]).toHaveLength(3);
    expect(batches[0][0].sql).toContain("INSERT INTO download_events");
    expect(batches[0][0].params[0]).toBe("copy");
    expect(batches[0][1].sql).toContain("INSERT INTO download_daily");
    expect(batches[0][2].sql).toContain("INSERT INTO download_country_daily");
    expect(batches[0][2].params[0]).toBe("UNKNOWN");
  });

  it("ignores registry index, non-200 responses, and HEAD requests", async () => {
    const { db, batches } = createMockDb();
    const { ctx, flush } = createExecutionContext();
    const env: WorkerEnv = {
      DB: db,
      ASSETS: {
        async fetch(input) {
          const url = new URL(typeof input === "string" ? input : input.url);
          if (url.pathname === "/r/missing.json") return new Response("Not Found", { status: 404 });
          return new Response("{}", { status: 200 });
        },
      },
    };

    await worker.fetch(new Request("https://kit.prop.show/r/registry.json"), env, ctx);
    await worker.fetch(new Request("https://kit.prop.show/r/missing.json"), env, ctx);
    await worker.fetch(
      new Request("https://kit.prop.show/r/copy.json", { method: "HEAD" }),
      env,
      ctx,
    );
    await worker.fetch(
      new Request("https://kit.prop.show/r/copy.json", {
        headers: { "user-agent": "Googlebot/2.1" },
      }),
      env,
      ctx,
    );
    await flush();
    expect(batches).toHaveLength(0);
  });

  it("deduplicates repeated downloads of the same item from the same IP within 60s", async () => {
    const store = new Map<string, Response>();
    const originalCaches = (globalThis as { caches?: unknown }).caches;
    (globalThis as { caches?: unknown }).caches = {
      default: {
        async match(req: Request) {
          return store.get(req.url)?.clone();
        },
        async put(req: Request, res: Response) {
          store.set(req.url, res.clone());
        },
      },
    };

    try {
      const { db, batches } = createMockDb();
      const { ctx, flush } = createExecutionContext();
      const env: WorkerEnv = {
        DB: db,
        ASSETS: {
          async fetch() {
            return new Response(JSON.stringify({ name: "project-overview" }), { status: 200 });
          },
        },
      };

      const makeReq = (path: string, ip: string) =>
        new Request(`https://kit.prop.show${path}`, {
          headers: {
            "user-agent": "node",
            "sec-fetch-mode": "cors",
            "cf-connecting-ip": ip,
          },
        });

      // Simulate shadcn-vue CLI fetching project-overview 3 times + frame 1 time from the same IP.
      await worker.fetch(makeReq("/r/project-overview.json", "203.0.113.10"), env, ctx);
      await flush();
      await worker.fetch(makeReq("/r/frame.json", "203.0.113.10"), env, ctx);
      await flush();
      await worker.fetch(makeReq("/r/project-overview.json", "203.0.113.10"), env, ctx);
      await flush();
      await worker.fetch(makeReq("/r/project-overview.json", "203.0.113.10"), env, ctx);
      await flush();
      // A different IP installing the same item should still be counted.
      await worker.fetch(makeReq("/r/project-overview.json", "198.51.100.22"), env, ctx);
      await flush();

      expect(batches).toHaveLength(3);
      expect(batches.map((batch) => batch[0].params[0])).toEqual([
        "project-overview",
        "frame",
        "project-overview",
      ]);
      // Raw IP addresses must never appear in cache keys.
      for (const key of store.keys()) {
        expect(key).not.toContain("203.0.113.10");
        expect(key).not.toContain("198.51.100.22");
      }
    } finally {
      if (originalCaches === undefined) {
        delete (globalThis as { caches?: unknown }).caches;
      } else {
        (globalThis as { caches?: unknown }).caches = originalCaches;
      }
    }
  });

  it("still returns the asset if D1 batch write fails", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { db } = createMockDb({ failBatch: true });
    const { ctx, flush } = createExecutionContext();
    const env: WorkerEnv = {
      DB: db,
      ASSETS: {
        async fetch() {
          return new Response(JSON.stringify({ name: "frame" }), { status: 200 });
        },
      },
    };

    const response = await worker.fetch(
      new Request("https://kit.prop.show/r/frame.json"),
      env,
      ctx,
    );
    expect(response.status).toBe(200);
    await flush();
    expect(errorSpy).toHaveBeenCalledOnce();
    errorSpy.mockRestore();
  });

  it("serves JSON stats with cache headers from /api/stats", async () => {
    const { db } = createMockDb({
      dailyRows: [{ day: "2026-12-02", count: 4 }],
      itemRows: [{ name: "copy", total: 4, last_window: 4, last_7d: 4, last_day: "2026-12-02" }],
    });
    const { ctx } = createExecutionContext();
    const env: WorkerEnv = {
      DB: db,
      ASSETS: {
        async fetch() {
          return new Response("unused", { status: 404 });
        },
      },
    };

    const response = await worker.fetch(
      new Request("https://kit.prop.show/api/stats?source=cli&days=30"),
      env,
      ctx,
    );
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("s-maxage=300");
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    const payload = (await response.json()) as {
      source: string;
      windowDays: number;
      totals: { allTime: number };
    };
    expect(payload.source).toBe("cli");
    expect(payload.windowDays).toBe(30);
    expect(payload.totals.allTime).toBe(4);
  });
});

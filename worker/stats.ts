export type TrafficSource = "cli" | "browser" | "bot";
export type StatsSourceFilter = "cli" | "all";
export type StatsWindowDays = 7 | 30 | 90;

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<T[]>;
}

export interface AssetsFetcher {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}

export interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

export interface WorkerEnv {
  ASSETS: AssetsFetcher;
  DB?: D1Database;
}

export interface CloudflareRequest extends Request {
  cf?: {
    country?: string;
  };
}

export interface DownloadEventRecord {
  name: string;
  createdAt: string;
  day: string;
  country: string | null;
  userAgent: string | null;
  referer: string | null;
  source: TrafficSource;
  status: number;
}

export interface DailyPoint {
  day: string;
  count: number;
}

export interface ItemStat {
  name: string;
  total: number;
  last30Days: number;
  last7Days: number;
  lastDownloadDay: string | null;
}

export interface CountryStat {
  country: string;
  count: number;
  share: number;
}

export interface RegistryStatsResponse {
  generatedAt: string;
  windowDays: number;
  source: StatsSourceFilter;
  totals: {
    allTime: number;
    last30Days: number;
    last7Days: number;
    activeItems: number;
  };
  daily: DailyPoint[];
  countries: CountryStat[];
  items: ItemStat[];
}

const REGISTRY_ITEM_PATH = /^\/r\/([a-z0-9][a-z0-9-]*)\.json$/i;
const BOT_UA_PATTERN =
  /bot|crawler|spider|slurp|bingpreview|headless|lighthouse|pingdom|uptime|monitor|facebookexternalhit|twitterbot|slackbot|discordbot|whatsapp|telegrambot|applebot|yandex|baiduspider|duckduckbot|semrush|ahrefs|mj12bot|dotbot|petalbot|bytespider|gptbot|claudebot|anthropic-ai|ccbot|scrapy|python-requests|go-http-client|java\/|libwww|curl\/|wget\/|httpie/i;

const MAX_HEADER_LENGTH = 256;

export function extractRegistryItemName(pathname: string): string | null {
  const match = pathname.match(REGISTRY_ITEM_PATH);
  if (!match) return null;
  const name = match[1].toLowerCase();
  if (name === "registry") return null;
  return name;
}

export function classifySource(headers: Headers): TrafficSource {
  const ua = headers.get("user-agent") ?? "";
  if (ua && BOT_UA_PATTERN.test(ua)) return "bot";
  const secFetchDest = (headers.get("sec-fetch-dest") ?? "").toLowerCase();
  if (headers.has("sec-ch-ua") || secFetchDest === "document" || /mozilla\//i.test(ua)) {
    return "browser";
  }
  return "cli";
}

function truncateHeader(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.length > MAX_HEADER_LENGTH ? trimmed.slice(0, MAX_HEADER_LENGTH) : trimmed;
}

export function formatUtcDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function shiftUtcDays(date: Date, deltaDays: number): Date {
  const copy = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  copy.setUTCDate(copy.getUTCDate() + deltaDays);
  return copy;
}

export function buildDownloadRecord(
  request: CloudflareRequest,
  name: string,
  status: number,
  now = new Date(),
): DownloadEventRecord {
  const createdAt = now.toISOString();
  return {
    name,
    createdAt,
    day: formatUtcDay(now),
    country: truncateHeader(request.cf?.country ?? request.headers.get("cf-ipcountry")),
    userAgent: truncateHeader(request.headers.get("user-agent")),
    referer: truncateHeader(request.headers.get("referer")),
    source: classifySource(request.headers),
    status,
  };
}

export function normalizeCountryCode(country: string | null | undefined): string {
  const cleaned = country?.trim().toUpperCase();
  if (!cleaned) return "UNKNOWN";
  return cleaned;
}

export async function recordDownload(db: D1Database, record: DownloadEventRecord): Promise<void> {
  const countryCode = normalizeCountryCode(record.country);

  const insertEvent = db
    .prepare(
      `INSERT INTO download_events (name, created_at, day, country, user_agent, referer, source, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      record.name,
      record.createdAt,
      record.day,
      record.country,
      record.userAgent,
      record.referer,
      record.source,
      record.status,
    );

  const upsertDaily = db
    .prepare(
      `INSERT INTO download_daily (name, day, source, count)
       VALUES (?, ?, ?, 1)
       ON CONFLICT(name, day, source) DO UPDATE SET count = count + 1`,
    )
    .bind(record.name, record.day, record.source);

  const upsertCountryDaily = db
    .prepare(
      `INSERT INTO download_country_daily (country, day, source, count)
       VALUES (?, ?, ?, 1)
       ON CONFLICT(country, day, source) DO UPDATE SET count = count + 1`,
    )
    .bind(countryCode, record.day, record.source);

  await db.batch([insertEvent, upsertDaily, upsertCountryDaily]);
}

export async function hashDedupeKey(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function extractClientIp(headers: Headers): string | null {
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || null;
}

export function parseStatsQuery(url: URL): {
  source: StatsSourceFilter;
  windowDays: StatsWindowDays;
} {
  const sourceParam = url.searchParams.get("source");
  const source: StatsSourceFilter = sourceParam === "all" ? "all" : "cli";

  const daysRaw = url.searchParams.get("days");
  const windowDays: StatsWindowDays = daysRaw === "7" ? 7 : daysRaw === "90" ? 90 : 30;

  return { source, windowDays };
}

interface DailyRow {
  day: string;
  count: number;
}

interface CountryRow {
  country: string;
  count: number;
}

interface ItemRow {
  name: string;
  total: number;
  last_window: number;
  last_7d: number;
  last_day: string | null;
}

export async function queryRegistryStats(
  db: D1Database,
  options: { source: StatsSourceFilter; windowDays: number; now?: Date },
): Promise<RegistryStatsResponse> {
  const now = options.now ?? new Date();
  const windowStartDay = formatUtcDay(shiftUtcDays(now, -(options.windowDays - 1)));
  const last7StartDay = formatUtcDay(shiftUtcDays(now, -6));

  const sourceClause = options.source === "all" ? `source IN ('cli', 'browser')` : `source = 'cli'`;

  const [dailyResult, countryResult, itemsResult] = await Promise.all([
    db
      .prepare(
        `SELECT day, SUM(count) AS count
         FROM download_daily
         WHERE ${sourceClause} AND day >= ?
         GROUP BY day
         ORDER BY day ASC`,
      )
      .bind(windowStartDay)
      .all<DailyRow>(),
    db
      .prepare(
        `SELECT country, SUM(count) AS count
         FROM download_country_daily
         WHERE ${sourceClause} AND day >= ?
         GROUP BY country
         ORDER BY count DESC, country ASC`,
      )
      .bind(windowStartDay)
      .all<CountryRow>(),
    db
      .prepare(
        `SELECT
           name,
           SUM(count) AS total,
           SUM(CASE WHEN day >= ? THEN count ELSE 0 END) AS last_window,
           SUM(CASE WHEN day >= ? THEN count ELSE 0 END) AS last_7d,
           MAX(day) AS last_day
         FROM download_daily
         WHERE ${sourceClause}
         GROUP BY name
         ORDER BY total DESC, name ASC`,
      )
      .bind(windowStartDay, last7StartDay)
      .all<ItemRow>(),
  ]);

  const dailyMap = new Map<string, number>();
  for (const row of dailyResult.results) {
    dailyMap.set(row.day, Number(row.count) || 0);
  }

  const daily: DailyPoint[] = [];
  for (let offset = -(options.windowDays - 1); offset <= 0; offset += 1) {
    const day = formatUtcDay(shiftUtcDays(now, offset));
    daily.push({ day, count: dailyMap.get(day) ?? 0 });
  }

  const countryTotal = countryResult.results.reduce(
    (sum, row) => sum + (Number(row.count) || 0),
    0,
  );
  const countries: CountryStat[] = countryResult.results
    .map((row) => {
      const count = Number(row.count) || 0;
      return {
        country: normalizeCountryCode(row.country),
        count,
        share: countryTotal > 0 ? Math.round((count / countryTotal) * 10_000) / 10_000 : 0,
      };
    })
    .filter((entry) => entry.count > 0);

  const items: ItemStat[] = itemsResult.results.map((row) => ({
    name: row.name,
    total: Number(row.total) || 0,
    last30Days: Number(row.last_window) || 0,
    last7Days: Number(row.last_7d) || 0,
    lastDownloadDay: row.last_day ?? null,
  }));

  let allTime = 0;
  let last30Days = 0;
  let last7Days = 0;
  let activeItems = 0;
  for (const item of items) {
    allTime += item.total;
    last30Days += item.last30Days;
    last7Days += item.last7Days;
    if (item.total > 0) activeItems += 1;
  }

  return {
    generatedAt: now.toISOString(),
    windowDays: options.windowDays,
    source: options.source,
    totals: {
      allTime,
      last30Days,
      last7Days,
      activeItems,
    },
    daily,
    countries,
    items,
  };
}

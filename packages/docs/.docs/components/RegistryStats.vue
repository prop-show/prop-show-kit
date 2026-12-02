<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import { useAppConfig } from "undocs/src/app/composables/useAppConfig.ts";
import Icon from "undocs/src/app/components/global/Icon.vue";
import registry from "../../../ui/registry.json";

type SourceFilter = "cli" | "all";
type WindowDays = 7 | 30 | 90;
type CategoryFilter = "all" | "component" | "block" | "ui-sdk";
type SortKey = "total" | "window" | "last7";

interface DailyPoint {
  day: string;
  count: number;
}

interface ItemStat {
  name: string;
  total: number;
  last30Days: number;
  last7Days: number;
  lastDownloadDay: string | null;
}

interface CountryStat {
  country: string;
  count: number;
  share: number;
}

interface RegistryStatsResponse {
  generatedAt: string;
  windowDays: number;
  source: SourceFilter;
  totals: {
    allTime: number;
    last30Days: number;
    last7Days: number;
    activeItems: number;
  };
  daily: DailyPoint[];
  countries?: CountryStat[];
  items: ItemStat[];
}

interface CatalogEntry {
  name: string;
  title: string;
  category: Exclude<CategoryFilter, "all">;
  to: string;
}

const { site } = useAppConfig();

const catalog: CatalogEntry[] = registry.items.map((item) => {
  if (item.type === "registry:block") {
    return {
      name: item.name,
      title: item.title,
      category: "block",
      to: `/blocks/${item.name}`,
    };
  }
  if (item.name.startsWith("ui-sdk-")) {
    return {
      name: item.name,
      title: item.title,
      category: "ui-sdk",
      to: `/ui-sdk/${item.name.slice("ui-sdk-".length)}`,
    };
  }
  return {
    name: item.name,
    title: item.title,
    category: "component",
    to: `/components/${item.name}`,
  };
});

const source = ref<SourceFilter>("cli");
const windowDays = ref<WindowDays>(30);
const category = ref<CategoryFilter>("all");
const sortBy = ref<SortKey>("total");
const query = ref("");

const loading = ref(true);
const errorState = ref<"none" | "unavailable" | "error">("none");
const stats = ref<RegistryStatsResponse | null>(null);
const activeDayIndex = ref<number | null>(null);
const copiedName = ref<string | null>(null);
let copyResetTimer: ReturnType<typeof setTimeout> | undefined;

const numberFormat = new Intl.NumberFormat("en-US");
const formatNumber = (value: number) => numberFormat.format(value);
const percentFormat = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
});
const formatShare = (share: number) => percentFormat.format(share);

let regionDisplayNames: Intl.DisplayNames | null = null;
try {
  regionDisplayNames = new Intl.DisplayNames(["en"], { type: "region" });
} catch {
  regionDisplayNames = null;
}

function formatRegionName(code: string): string {
  const upper = code.toUpperCase();
  if (upper === "UNKNOWN") return "Unknown";
  if (upper === "OTHER") return "Other";
  if (upper === "T1") return "Tor network";
  if (/^[A-Z]{2}$/.test(upper)) {
    try {
      return regionDisplayNames?.of(upper) ?? upper;
    } catch {
      return upper;
    }
  }
  return upper;
}

const MAX_DISPLAY_REGIONS = 8;

const displayedRegions = computed(() => {
  const raw = stats.value?.countries ?? [];
  if (raw.length <= MAX_DISPLAY_REGIONS) {
    return raw.map((entry) => ({
      code: entry.country,
      label: formatRegionName(entry.country),
      count: entry.count,
      share: entry.share,
    }));
  }
  const top = raw.slice(0, MAX_DISPLAY_REGIONS).map((entry) => ({
    code: entry.country,
    label: formatRegionName(entry.country),
    count: entry.count,
    share: entry.share,
  }));
  const rest = raw.slice(MAX_DISPLAY_REGIONS);
  const restCount = rest.reduce((sum, entry) => sum + entry.count, 0);
  const restShare = rest.reduce((sum, entry) => sum + entry.share, 0);
  return [
    ...top,
    {
      code: "OTHER",
      label: `Other (${rest.length})`,
      count: restCount,
      share: Math.min(1, restShare),
    },
  ];
});

const regionTotalCount = computed(() => stats.value?.countries?.length ?? 0);

function buildFallbackDaily(days: number): DailyPoint[] {
  const now = new Date();
  const points: DailyPoint[] = [];
  for (let offset = -(days - 1); offset <= 0; offset += 1) {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    date.setUTCDate(date.getUTCDate() + offset);
    points.push({ day: date.toISOString().slice(0, 10), count: 0 });
  }
  return points;
}

async function fetchStats(bypassBrowserCache = false) {
  loading.value = true;
  errorState.value = "none";
  try {
    const response = await fetch(`/api/stats?source=${source.value}&days=${windowDays.value}`, {
      headers: { accept: "application/json" },
      cache: bypassBrowserCache ? "no-cache" : "default",
    });
    const contentType = response.headers.get("content-type") ?? "";
    if (!response.ok || !contentType.includes("application/json")) {
      stats.value = null;
      errorState.value =
        response.status === 404 || response.status === 503 ? "unavailable" : "error";
      return;
    }
    stats.value = (await response.json()) as RegistryStatsResponse;
    activeDayIndex.value = null;
  } catch {
    stats.value = null;
    errorState.value = "error";
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  void fetchStats();
});

watch([source, windowDays], () => {
  void fetchStats();
});

const dailySeries = computed(() => stats.value?.daily ?? buildFallbackDaily(windowDays.value));

const chartMax = computed(() => {
  const max = Math.max(0, ...dailySeries.value.map((point) => point.count));
  if (max <= 4) return Math.max(4, max);
  const magnitude = 10 ** Math.floor(Math.log10(max));
  return Math.ceil(max / magnitude) * magnitude;
});

const chartHasData = computed(() => dailySeries.value.some((point) => point.count > 0));

const activePoint = computed(() => {
  if (activeDayIndex.value === null) return null;
  return dailySeries.value[activeDayIndex.value] ?? null;
});

const chartSummaryLabel = computed(() => {
  if (activePoint.value) {
    const unit = activePoint.value.count === 1 ? "download" : "downloads";
    return `${activePoint.value.day} · ${formatNumber(activePoint.value.count)} ${unit}`;
  }
  if (!stats.value) {
    return `Last ${windowDays.value} days (UTC)`;
  }
  return `${formatNumber(stats.value.totals.last30Days)} in the last ${windowDays.value} days`;
});

const mergedItems = computed(() => {
  const byName = new Map<string, ItemStat>();
  for (const item of stats.value?.items ?? []) {
    byName.set(item.name, item);
  }

  const known = new Set<string>();
  const rows = catalog.map((entry) => {
    known.add(entry.name);
    const stat = byName.get(entry.name);
    return {
      ...entry,
      total: stat?.total ?? 0,
      lastWindow: stat?.last30Days ?? 0,
      last7Days: stat?.last7Days ?? 0,
      lastDownloadDay: stat?.lastDownloadDay ?? null,
    };
  });

  // Include any legacy or renamed entries that still have historical records in D1.
  for (const [name, stat] of byName) {
    if (known.has(name)) continue;
    rows.push({
      name,
      title: name,
      category: "component",
      to: `/components/${name}`,
      total: stat.total,
      lastWindow: stat.last30Days,
      last7Days: stat.last7Days,
      lastDownloadDay: stat.lastDownloadDay,
    });
  }

  return rows;
});

const filteredItems = computed(() => {
  const needle = query.value.trim().toLowerCase();
  const list = mergedItems.value.filter((item) => {
    if (category.value !== "all" && item.category !== category.value) return false;
    if (!needle) return true;
    return item.name.toLowerCase().includes(needle) || item.title.toLowerCase().includes(needle);
  });

  return [...list].sort((a, b) => {
    const primary =
      sortBy.value === "window"
        ? b.lastWindow - a.lastWindow
        : sortBy.value === "last7"
          ? b.last7Days - a.last7Days
          : b.total - a.total;
    if (primary !== 0) return primary;
    if (b.total !== a.total) return b.total - a.total;
    return a.name.localeCompare(b.name);
  });
});

const maxRowMetric = computed(() => {
  let max = 0;
  for (const item of filteredItems.value) {
    const value =
      sortBy.value === "window"
        ? item.lastWindow
        : sortBy.value === "last7"
          ? item.last7Days
          : item.total;
    if (value > max) max = value;
  }
  return max;
});

function rowMetric(item: { total: number; lastWindow: number; last7Days: number }): number {
  if (sortBy.value === "window") return item.lastWindow;
  if (sortBy.value === "last7") return item.last7Days;
  return item.total;
}

function categoryLabel(value: Exclude<CategoryFilter, "all">): string {
  if (value === "block") return "Block";
  if (value === "ui-sdk") return "UI SDK";
  return "Component";
}

function shortDate(day: string): string {
  return day.slice(5);
}

const updatedLabel = computed(() => {
  if (!stats.value?.generatedAt) return null;
  const date = new Date(stats.value.generatedAt);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().replace("T", " ").slice(0, 16) + " UTC";
});

async function copyInstallCommand(name: string) {
  const url = new URL(`r/${name}.json`, site.url).href;
  const command = `npx shadcn-vue@latest add ${url}`;
  try {
    await navigator.clipboard.writeText(command);
    copiedName.value = name;
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      if (copiedName.value === name) copiedName.value = null;
    }, 1800);
  } catch {
    copiedName.value = null;
  }
}

const categoryCounts = computed(() => ({
  all: catalog.length,
  component: catalog.filter((item) => item.category === "component").length,
  block: catalog.filter((item) => item.category === "block").length,
  "ui-sdk": catalog.filter((item) => item.category === "ui-sdk").length,
}));
</script>

<template>
  <div class="not-prose mt-6 space-y-6">
    <!-- Controls bar -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label="Traffic source"
          class="inline-flex rounded-lg border border-border bg-muted/40 p-0.5 text-xs"
        >
          <button
            type="button"
            class="rounded-md px-2.5 py-1 font-medium transition-colors"
            :class="
              source === 'cli'
                ? 'bg-background text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground'
            "
            @click="source = 'cli'"
          >
            CLI installs
          </button>
          <button
            type="button"
            class="rounded-md px-2.5 py-1 font-medium transition-colors"
            :class="
              source === 'all'
                ? 'bg-background text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground'
            "
            @click="source = 'all'"
          >
            CLI + browser
          </button>
        </div>

        <div
          role="group"
          aria-label="Time window"
          class="inline-flex rounded-lg border border-border bg-muted/40 p-0.5 text-xs"
        >
          <button
            v-for="days in [7, 30, 90] as const"
            :key="days"
            type="button"
            class="rounded-md px-2.5 py-1 font-medium tabular-nums transition-colors"
            :class="
              windowDays === days
                ? 'bg-background text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground'
            "
            @click="windowDays = days"
          >
            {{ days }}d
          </button>
        </div>
      </div>

      <div class="flex items-center gap-2 text-xs text-muted-foreground">
        <span v-if="updatedLabel" class="tabular-nums">Updated {{ updatedLabel }}</span>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent disabled:opacity-50"
          :disabled="loading"
          @click="fetchStats(true)"
        >
          <Icon
            name="i-lucide-refresh-cw"
            class="size-3.5"
            :class="loading ? 'animate-spin' : ''"
          />
          Refresh
        </button>
      </div>
    </div>

    <!-- API status notice (local undocs dev or transient error) -->
    <div
      v-if="errorState !== 'none'"
      class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground"
    >
      <div class="flex items-start gap-2.5">
        <Icon name="i-lucide-database" class="mt-0.5 size-4 shrink-0 text-foreground" />
        <p class="m-0 leading-relaxed">
          <template v-if="errorState === 'unavailable'">
            Live counts are served from Cloudflare D1 at
            <code class="rounded bg-muted px-1 py-0.5 text-xs text-foreground">/api/stats</code>. In
            local docs dev without Wrangler, the full catalog is shown below without live numbers.
          </template>
          <template v-else>
            Could not load download stats from
            <code class="rounded bg-muted px-1 py-0.5 text-xs text-foreground">/api/stats</code>.
            Try refreshing in a moment.
          </template>
        </p>
      </div>
      <button
        type="button"
        class="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
        @click="fetchStats(true)"
      >
        Retry
      </button>
    </div>

    <!-- Summary strip -->
    <div
      class="grid grid-cols-2 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-4 sm:divide-x sm:divide-y-0"
    >
      <div class="px-4 py-3.5">
        <div class="text-xs text-muted-foreground">Total downloads</div>
        <div class="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
          <span
            v-if="loading && !stats"
            class="inline-block h-7 w-16 animate-pulse rounded bg-muted"
          />
          <template v-else>{{ stats ? formatNumber(stats.totals.allTime) : "—" }}</template>
        </div>
      </div>
      <div class="border-l border-border px-4 py-3.5 sm:border-l-0">
        <div class="text-xs text-muted-foreground">Last {{ windowDays }} days</div>
        <div class="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
          <span
            v-if="loading && !stats"
            class="inline-block h-7 w-16 animate-pulse rounded bg-muted"
          />
          <template v-else>{{ stats ? formatNumber(stats.totals.last30Days) : "—" }}</template>
        </div>
      </div>
      <div class="px-4 py-3.5">
        <div class="text-xs text-muted-foreground">Last 7 days</div>
        <div class="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
          <span
            v-if="loading && !stats"
            class="inline-block h-7 w-14 animate-pulse rounded bg-muted"
          />
          <template v-else>{{ stats ? formatNumber(stats.totals.last7Days) : "—" }}</template>
        </div>
      </div>
      <div class="border-l border-border px-4 py-3.5 sm:border-l-0">
        <div class="text-xs text-muted-foreground">Installed entries</div>
        <div class="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
          <span
            v-if="loading && !stats"
            class="inline-block h-7 w-14 animate-pulse rounded bg-muted"
          />
          <template v-else>
            <span>{{ stats ? stats.totals.activeItems : "—" }}</span>
            <span class="text-sm font-normal text-muted-foreground"> / {{ catalog.length }}</span>
          </template>
        </div>
      </div>
    </div>

    <!-- Daily trend chart -->
    <section class="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <div class="text-sm font-semibold text-foreground">Daily downloads</div>
        <span class="text-xs text-muted-foreground tabular-nums">{{ chartSummaryLabel }}</span>
      </div>

      <div class="mt-4">
        <div class="relative h-44 w-full" @mouseleave="activeDayIndex = null">
          <!-- Y-axis guides -->
          <div
            class="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between border-t border-dashed border-border/70 text-[11px] text-muted-foreground tabular-nums"
          >
            <span class="bg-card pr-1.5">{{ formatNumber(chartMax) }}</span>
          </div>
          <div
            class="pointer-events-none absolute inset-x-0 top-1/2 flex items-center justify-between border-t border-dashed border-border/50 text-[11px] text-muted-foreground tabular-nums"
          >
            <span class="bg-card pr-1.5">{{ formatNumber(Math.round(chartMax / 2)) }}</span>
          </div>
          <div class="pointer-events-none absolute inset-x-0 bottom-0 border-b border-border" />

          <!-- Bars -->
          <div
            class="relative flex h-full items-end gap-[2px] pl-8 pt-2 sm:gap-1"
            role="img"
            :aria-label="`Daily downloads chart for the last ${windowDays} days`"
          >
            <button
              v-for="(point, index) in dailySeries"
              :key="point.day"
              type="button"
              class="group relative flex h-full min-w-0 flex-1 items-end focus:outline-none"
              :aria-label="`${point.day}: ${point.count} downloads`"
              @mouseenter="activeDayIndex = index"
              @focus="activeDayIndex = index"
              @blur="activeDayIndex = null"
            >
              <span
                class="w-full rounded-t-[2px] transition-all duration-150"
                :class="
                  activeDayIndex === index
                    ? 'bg-brand'
                    : point.count > 0
                      ? 'bg-brand/75 group-hover:bg-brand'
                      : 'bg-muted/60 group-hover:bg-muted-foreground/30'
                "
                :style="{
                  height:
                    point.count > 0
                      ? `${Math.max(4, Math.round((point.count / chartMax) * 100))}%`
                      : '2px',
                }"
              />
            </button>
          </div>
        </div>

        <!-- X-axis date anchors -->
        <div
          class="mt-2 flex items-center justify-between pl-8 text-[11px] text-muted-foreground tabular-nums"
        >
          <span>{{ shortDate(dailySeries[0]?.day ?? "") }}</span>
          <span>{{ shortDate(dailySeries[Math.floor(dailySeries.length / 2)]?.day ?? "") }}</span>
          <span>{{ shortDate(dailySeries[dailySeries.length - 1]?.day ?? "") }}</span>
        </div>

        <p
          v-if="!loading && stats && !chartHasData"
          class="mt-3 mb-0 text-xs text-muted-foreground"
        >
          No downloads recorded in this window yet. Counts populate automatically when someone runs
          <code class="rounded bg-muted px-1 py-0.5 text-foreground">shadcn-vue add</code> against
          this registry.
        </p>
      </div>
    </section>

    <!-- Top regions -->
    <section class="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <div class="text-sm font-semibold text-foreground">Top regions</div>
        <span class="text-xs text-muted-foreground tabular-nums">
          <template v-if="regionTotalCount > 0">
            {{ regionTotalCount }} {{ regionTotalCount === 1 ? "region" : "regions" }} · Last
            {{ windowDays }} days
          </template>
          <template v-else>Last {{ windowDays }} days</template>
        </span>
      </div>

      <div v-if="loading && !stats" class="mt-4 grid gap-3 sm:grid-cols-2">
        <div v-for="n in 4" :key="n" class="space-y-1.5">
          <div class="h-4 w-32 animate-pulse rounded bg-muted" />
          <div class="h-1.5 w-full animate-pulse rounded-full bg-muted" />
        </div>
      </div>

      <div
        v-else-if="displayedRegions.length > 0"
        class="mt-4 grid gap-x-6 gap-y-3"
        :class="displayedRegions.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'"
      >
        <div v-for="region in displayedRegions" :key="region.code" class="space-y-1.5">
          <div class="flex items-baseline justify-between gap-2 text-sm">
            <div class="flex min-w-0 items-baseline gap-2">
              <span class="truncate font-medium text-foreground">{{ region.label }}</span>
              <code
                v-if="region.code !== 'OTHER' && region.code !== 'UNKNOWN'"
                class="text-[11px] text-muted-foreground"
              >
                {{ region.code }}
              </code>
            </div>
            <div class="flex shrink-0 items-baseline gap-2 text-xs tabular-nums">
              <span class="font-medium text-foreground">{{ formatNumber(region.count) }}</span>
              <span class="w-11 text-right text-muted-foreground">
                {{ formatShare(region.share) }}
              </span>
            </div>
          </div>
          <div class="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              class="h-full rounded-full bg-brand/75 transition-all"
              :style="{ width: `${Math.max(3, Math.round(region.share * 100))}%` }"
            />
          </div>
        </div>
      </div>

      <p v-else class="mt-3 mb-0 text-xs text-muted-foreground">
        No regional data recorded in this window yet. Country codes are derived from Cloudflare edge
        metadata without storing IP addresses.
      </p>
    </section>

    <!-- Leaderboard -->
    <section class="overflow-hidden rounded-xl border border-border bg-card">
      <div
        class="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3"
      >
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            v-for="tab in [
              { id: 'all', label: 'All' },
              { id: 'component', label: 'Components' },
              { id: 'block', label: 'Blocks' },
              { id: 'ui-sdk', label: 'UI SDK' },
            ] as const"
            :key="tab.id"
            type="button"
            class="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
            :class="
              category === tab.id
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            "
            @click="category = tab.id"
          >
            <span>{{ tab.label }}</span>
            <span class="opacity-70 tabular-nums">{{ categoryCounts[tab.id] }}</span>
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <label class="relative block">
            <span class="sr-only">Filter registry entries</span>
            <Icon
              name="i-lucide-search"
              class="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              v-model="query"
              type="search"
              placeholder="Filter entries..."
              class="h-8 w-44 rounded-md border border-border bg-background pr-2.5 pl-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none sm:w-52"
            />
          </label>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-border bg-muted/30 text-xs text-muted-foreground">
              <th class="px-4 py-2.5 font-medium">Entry</th>
              <th class="hidden px-3 py-2.5 font-medium sm:table-cell">Type</th>
              <th class="px-3 py-2.5 text-right font-medium">
                <button
                  type="button"
                  class="inline-flex items-center gap-1 hover:text-foreground"
                  :class="sortBy === 'last7' ? 'text-foreground' : ''"
                  @click="sortBy = 'last7'"
                >
                  7d
                </button>
              </th>
              <th class="px-3 py-2.5 text-right font-medium">
                <button
                  type="button"
                  class="inline-flex items-center gap-1 hover:text-foreground"
                  :class="sortBy === 'window' ? 'text-foreground' : ''"
                  @click="sortBy = 'window'"
                >
                  {{ windowDays }}d
                </button>
              </th>
              <th class="px-4 py-2.5 text-right font-medium">
                <button
                  type="button"
                  class="inline-flex items-center gap-1 hover:text-foreground"
                  :class="sortBy === 'total' ? 'text-foreground' : ''"
                  @click="sortBy = 'total'"
                >
                  Total
                </button>
              </th>
              <th class="w-10 px-3 py-2.5 text-right font-medium">
                <span class="sr-only">Copy install command</span>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr
              v-for="item in filteredItems"
              :key="item.name"
              class="transition-colors hover:bg-muted/30"
            >
              <td class="px-4 py-2.5">
                <div class="flex flex-col gap-1">
                  <div class="flex items-baseline gap-2">
                    <a
                      :href="item.to"
                      class="font-medium text-foreground no-underline hover:text-brand"
                    >
                      {{ item.title }}
                    </a>
                    <code class="text-xs text-muted-foreground">{{ item.name }}</code>
                  </div>
                  <div
                    v-if="maxRowMetric > 0"
                    class="h-1 w-full max-w-48 overflow-hidden rounded-full bg-muted"
                  >
                    <div
                      class="h-full rounded-full bg-brand/70 transition-all"
                      :style="{
                        width: `${
                          rowMetric(item) > 0
                            ? Math.max(4, Math.round((rowMetric(item) / maxRowMetric) * 100))
                            : 0
                        }%`,
                      }"
                    />
                  </div>
                </div>
              </td>
              <td class="hidden px-3 py-2.5 sm:table-cell">
                <span
                  class="inline-flex rounded-md border border-border bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                >
                  {{ categoryLabel(item.category) }}
                </span>
              </td>
              <td class="px-3 py-2.5 text-right text-muted-foreground tabular-nums">
                {{ stats ? formatNumber(item.last7Days) : "—" }}
              </td>
              <td class="px-3 py-2.5 text-right text-muted-foreground tabular-nums">
                {{ stats ? formatNumber(item.lastWindow) : "—" }}
              </td>
              <td class="px-4 py-2.5 text-right font-medium text-foreground tabular-nums">
                {{ stats ? formatNumber(item.total) : "—" }}
              </td>
              <td class="px-3 py-2.5 text-right">
                <button
                  type="button"
                  class="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  :title="`Copy install command for ${item.name}`"
                  :aria-label="`Copy install command for ${item.name}`"
                  @click="copyInstallCommand(item.name)"
                >
                  <Icon
                    :name="copiedName === item.name ? 'i-lucide-check' : 'i-lucide-copy'"
                    class="size-3.5"
                    :class="copiedName === item.name ? 'text-brand' : ''"
                  />
                </button>
              </td>
            </tr>
            <tr v-if="filteredItems.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-sm text-muted-foreground">
                No entries match "{{ query }}".
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <p class="m-0 text-xs leading-relaxed text-muted-foreground">
      Counts come from successful
      <code class="rounded bg-muted px-1 py-0.5 text-foreground">GET /r/&lt;name&gt;.json</code>
      requests recorded in Cloudflare D1, excluding
      <code class="rounded bg-muted px-1 py-0.5 text-foreground">/r/registry.json</code> and
      automated bots. Transitive
      <code class="rounded bg-muted px-1 py-0.5 text-foreground">registryDependencies</code>
      fetched by the CLI are counted alongside direct installs.
      <a
        href="/blog/tracking-registry-downloads"
        class="text-foreground underline underline-offset-4 hover:text-brand"
      >
        Read how tracking works </a
      >.
    </p>
  </div>
</template>

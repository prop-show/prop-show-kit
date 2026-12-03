<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import registry from "../../../ui/registry.json";

const componentCount = registry.items.filter(
  (item) => item.type === "registry:component" && !item.name.startsWith("ui-sdk-"),
).length;
const blockCount = registry.items.filter((item) => item.type === "registry:block").length;
const uiSdkCount = registry.items.filter((item) => item.name.startsWith("ui-sdk-")).length;

const totalDownloads = ref<number | null>(null);
const numberFormat = new Intl.NumberFormat("en-US");

onMounted(async () => {
  try {
    const response = await fetch("/api/stats?source=cli&days=30", {
      headers: { accept: "application/json" },
    });
    const contentType = response.headers.get("content-type") ?? "";
    if (!response.ok || !contentType.includes("application/json")) return;
    const data = (await response.json()) as { totals?: { allTime?: number } };
    if (typeof data.totals?.allTime === "number") {
      totalDownloads.value = data.totals.allTime;
    }
  } catch {
    // Keep graceful fallback when the Worker stats endpoint is unavailable locally.
  }
});

const metrics = computed(() => [
  { value: String(componentCount), label: "Components", to: "/components" },
  { value: String(blockCount), label: "Blocks", to: "/blocks" },
  { value: String(uiSdkCount), label: "UI SDK", to: "/ui-sdk" },
  {
    value: totalDownloads.value === null ? "—" : numberFormat.format(totalDownloads.value),
    label: "Downloads",
    to: "/stats",
  },
]);
</script>

<template>
  <section aria-label="Registry overview" class="landing-metrics-band not-prose">
    <div class="mx-auto w-full max-w-[var(--ui-container)] px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 divide-border/70 md:grid-cols-4 md:divide-x">
        <a
          v-for="(metric, index) in metrics"
          :key="metric.label"
          :href="metric.to"
          class="group flex flex-col items-center justify-center px-4 py-7 text-center no-underline! transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/50 sm:py-9"
          :class="[
            index % 2 === 1 ? 'border-l border-border/70 md:border-l-0' : '',
            index >= 2 ? 'border-t border-border/70 md:border-t-0' : '',
          ]"
        >
          <span
            class="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums transition-colors group-hover:text-brand sm:text-3xl"
          >
            {{ metric.value }}
          </span>
          <span
            class="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-foreground/80"
          >
            {{ metric.label }}
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.landing-metrics-band {
  width: 100vw;
  margin-inline: calc(50% - 50vw);
  margin-bottom: 1.5rem;
  border-top: 1px solid color-mix(in oklab, var(--border) 80%, transparent);
  border-bottom: 1px solid color-mix(in oklab, var(--border) 80%, transparent);
  background: color-mix(in oklab, var(--card) 55%, transparent);
}

@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .landing-metrics-band {
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
  }
}

@media (min-width: 640px) {
  .landing-metrics-band {
    margin-bottom: 2.5rem;
  }
}
</style>

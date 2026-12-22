<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import {
  CircleCheckIcon,
  ClockIcon,
  GitBranchIcon,
  GlobeIcon,
  LoaderCircleIcon,
  RocketIcon,
  RotateCcwIcon,
  TerminalIcon,
  XCircleIcon,
} from "@lucide/vue";
import { Filters, type Filter, type FilterFieldConfig } from "@/components/filters";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/components/frame";
import { InlineCopyText } from "@/components/inline-copy-text";
import { InlineTip } from "@/components/inline-tip";
import { LayerDialog } from "@/components/layer-dialog";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DeploymentItem {
  id: string;
  commit: string;
  message: string;
  branch: string;
  environment: "production" | "preview";
  status: "ready" | "building" | "failed";
  duration: string;
  author: string;
  createdAt: string;
  current?: boolean;
  logs: string[];
}

const deployments = ref<DeploymentItem[]>([
  {
    id: "dpl_9f42a1c",
    commit: "8c3d19a",
    message: "feat(blocks): add custom domains and deployment history",
    branch: "main",
    environment: "production",
    status: "ready",
    duration: "42s",
    author: "alex",
    createdAt: "6 minutes ago",
    current: true,
    logs: [
      "[00:01] Cloning repository @ 8c3d19a",
      "[00:09] Installing workspace dependencies with pnpm",
      "[00:26] Building registry artifacts and docs bundle",
      "[00:42] Deployed to edge network (iad1, fra1, hnd1)",
    ],
  },
  {
    id: "dpl_8b19e04",
    commit: "4e7a210",
    message: "fix(filters): preserve keyboard focus when clearing chips",
    branch: "feat/filter-focus",
    environment: "preview",
    status: "building",
    duration: "19s",
    author: "jamie",
    createdAt: "18 minutes ago",
    logs: [
      "[00:01] Cloning repository @ 4e7a210",
      "[00:08] Installing workspace dependencies with pnpm",
      "[00:19] Compiling client bundle…",
    ],
  },
  {
    id: "dpl_7a03c8f",
    commit: "1b9c6d2",
    message: "chore(deps): bump tailwind and icon packages",
    branch: "chore/deps",
    environment: "preview",
    status: "failed",
    duration: "27s",
    author: "sam",
    createdAt: "2 hours ago",
    logs: [
      "[00:01] Cloning repository @ 1b9c6d2",
      "[00:11] Installing workspace dependencies",
      "[00:27] Error: typecheck failed in packages/docs/scripts/undocs.mjs",
    ],
  },
  {
    id: "dpl_6c58d2e",
    commit: "a20f51b",
    message: "docs(blocks): update workspace guide and preview heights",
    branch: "main",
    environment: "production",
    status: "ready",
    duration: "39s",
    author: "alex",
    createdAt: "Yesterday",
    logs: [
      "[00:01] Cloning repository @ a20f51b",
      "[00:10] Installing workspace dependencies",
      "[00:39] Deployed to production edge",
    ],
  },
]);

const fields: FilterFieldConfig<string>[] = [
  {
    key: "status",
    label: "Status",
    icon: CircleCheckIcon,
    type: "multiselect",
    searchable: false,
    options: [
      { value: "ready", label: "Ready", icon: CircleCheckIcon },
      { value: "building", label: "Building", icon: ClockIcon },
      { value: "failed", label: "Failed", icon: XCircleIcon },
    ],
  },
  {
    key: "environment",
    label: "Environment",
    icon: GlobeIcon,
    type: "select",
    searchable: false,
    options: [
      { value: "production", label: "Production" },
      { value: "preview", label: "Preview" },
    ],
  },
  {
    key: "branch",
    label: "Branch",
    icon: GitBranchIcon,
    type: "text",
    placeholder: "Filter by branch…",
  },
];

const activeFilters = shallowRef<Filter<string>[]>([]);
const selectedDeployment = shallowRef<DeploymentItem | null>(null);
const logsOpen = shallowRef(false);
const redeployingId = shallowRef<string | null>(null);
const notice = shallowRef("");

const filteredDeployments = computed(() =>
  deployments.value.filter((item) =>
    activeFilters.value.every((filter) => {
      if (!filter.values.length) return true;
      const value = item[filter.field as keyof DeploymentItem];
      if (typeof value !== "string") return true;
      if (filter.operator === "contains") {
        return value.toLowerCase().includes(filter.values[0]?.toLowerCase() ?? "");
      }
      if (filter.operator === "is_not" || filter.operator === "is_not_any_of") {
        return !filter.values.includes(value);
      }
      return filter.values.includes(value);
    }),
  ),
);

function statusColor(status: DeploymentItem["status"]) {
  if (status === "ready") return "green";
  if (status === "building") return "blue";
  return "red";
}

function statusLabel(status: DeploymentItem["status"]) {
  if (status === "ready") return "Ready";
  if (status === "building") return "Building";
  return "Failed";
}

function openLogs(item: DeploymentItem) {
  selectedDeployment.value = item;
  logsOpen.value = true;
}

function rollbackTo(item: DeploymentItem) {
  for (const entry of deployments.value) {
    entry.current = entry.id === item.id;
  }
  notice.value = `Promoted ${item.id} (${item.commit}) as the current production deployment.`;
}

function redeploy(item: DeploymentItem) {
  if (redeployingId.value) return;
  redeployingId.value = item.id;
  setTimeout(() => {
    item.status = "ready";
    item.duration = "36s";
    item.createdAt = "Just now";
    redeployingId.value = null;
    notice.value = `Redeployed ${item.branch} @ ${item.commit} successfully.`;
  }, 450);
}
</script>

<template>
  <section aria-label="Deployments" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Deployments</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Inspect recent builds, filter by branch or status, inspect logs, and roll back production.
        </p>
      </div>
      <Button
        v-if="activeFilters.length"
        type="button"
        variant="outline"
        size="sm"
        @click="activeFilters = []"
      >
        <RotateCcwIcon aria-hidden="true" class="size-3.5" />
        Reset filters
      </Button>
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <Filters v-model:filters="activeFilters" :fields="fields" />

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <RocketIcon aria-hidden="true" class="size-4 text-muted-foreground" />
          Deployment history
        </FrameTitle>
        <FrameDescription>
          Showing {{ filteredDeployments.length }} of {{ deployments.length }} deployments.
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul
          v-if="filteredDeployments.length"
          aria-label="Deployments list"
          class="divide-y divide-border"
        >
          <li
            v-for="item in filteredDeployments"
            :key="item.id"
            class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="min-w-0 flex-1 space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <p class="truncate text-sm font-medium">{{ item.message }}</p>
                <Badge v-if="item.current" variant="default">Current</Badge>
                <Badge variant="secondary">{{ item.environment }}</Badge>
              </div>
              <div
                class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground"
              >
                <span class="inline-flex items-center gap-1 font-mono">
                  <GitBranchIcon aria-hidden="true" class="size-3" />
                  {{ item.branch }}
                </span>
                <InlineCopyText
                  :value="item.commit"
                  size="xs"
                  :labels="{ copyAction: `Copy commit ${item.commit}`, copied: 'Commit copied' }"
                >
                  {{ item.commit }}
                </InlineCopyText>
                <span>{{ item.duration }}</span>
                <span>by {{ item.author }} · {{ item.createdAt }}</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 sm:shrink-0">
              <StatusBadge variant="outline" :color="statusColor(item.status)">
                {{ statusLabel(item.status) }}
              </StatusBadge>
              <Button type="button" variant="outline" size="sm" @click="openLogs(item)">
                <TerminalIcon aria-hidden="true" class="size-3.5" />
                Logs
              </Button>
              <Button
                v-if="item.environment === 'production' && item.status === 'ready' && !item.current"
                type="button"
                variant="outline"
                size="sm"
                @click="rollbackTo(item)"
              >
                <RotateCcwIcon aria-hidden="true" class="size-3.5" />
                Rollback
              </Button>
              <Button
                v-else-if="item.status === 'failed'"
                type="button"
                variant="outline"
                size="sm"
                :disabled="redeployingId === item.id"
                @click="redeploy(item)"
              >
                <LoaderCircleIcon
                  v-if="redeployingId === item.id"
                  aria-hidden="true"
                  class="size-3.5 animate-spin"
                />
                Retry
              </Button>
            </div>
          </li>
        </ul>
        <p v-else role="status" class="py-12 text-center text-sm text-muted-foreground">
          No deployments match the current filters.
        </p>
      </FramePanel>
      <FrameFooter aria-live="polite">
        {{ filteredDeployments.length }}
        {{ filteredDeployments.length === 1 ? "deployment" : "deployments" }}
      </FrameFooter>
    </Frame>

    <LayerDialog
      v-model:open="logsOpen"
      :title="`Build logs · ${selectedDeployment?.id ?? ''}`"
      :description="`${selectedDeployment?.branch ?? ''} @ ${selectedDeployment?.commit ?? ''}`"
      action-label="Close"
      @action="logsOpen = false"
    >
      <pre
        class="max-h-72 overflow-auto rounded-lg border bg-muted/50 p-3 font-mono text-xs leading-relaxed text-foreground"
        >{{ selectedDeployment?.logs.join("\n") }}</pre>
    </LayerDialog>
  </section>
</template>

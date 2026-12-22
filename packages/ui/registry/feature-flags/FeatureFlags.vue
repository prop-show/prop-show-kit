<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { FlagIcon, Trash2Icon } from "@lucide/vue";
import { DeleteResource } from "@/components/delete-resource";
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
import { Slider } from "@/components/slider";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreateFeatureFlagDialog, { type FlagEnvironment } from "./CreateFeatureFlagDialog.vue";

interface FeatureFlagItem {
  id: string;
  key: string;
  description: string;
  environment: FlagEnvironment;
  enabled: boolean;
  rollout: number[];
}

const flags = ref<FeatureFlagItem[]>([
  {
    id: "flag-1",
    key: "edge-image-optimizer",
    description: "Serve AVIF/WebP variants directly from regional edge nodes.",
    environment: "Production",
    enabled: true,
    rollout: [100],
  },
  {
    id: "flag-2",
    key: "realtime-log-stream",
    description: "Stream live deployment stdout over Server-Sent Events.",
    environment: "Production",
    enabled: true,
    rollout: [35],
  },
  {
    id: "flag-3",
    key: "saml-jit-provisioning",
    description: "Automatically create workspace accounts on first SAML sign-in.",
    environment: "Preview",
    enabled: false,
    rollout: [0],
  },
]);

const activeEnv = shallowRef<"All" | FlagEnvironment>("All");
const pendingDelete = shallowRef<FeatureFlagItem | null>(null);
const deleteOpen = shallowRef(false);
const notice = shallowRef("");

const existingKeys = computed(() => flags.value.map((item) => item.key));
const visibleFlags = computed(() =>
  activeEnv.value === "All"
    ? flags.value
    : flags.value.filter((item) => item.environment === activeEnv.value),
);

function handleCreate(payload: {
  key: string;
  description: string;
  environment: FlagEnvironment;
  rollout: number;
}) {
  flags.value.unshift({
    id: `flag-${Date.now()}`,
    key: payload.key,
    description: payload.description,
    environment: payload.environment,
    enabled: payload.rollout > 0,
    rollout: [payload.rollout],
  });
  notice.value = `Created flag "${payload.key}" (${payload.rollout}% in ${payload.environment}).`;
}

function toggleFlag(flag: FeatureFlagItem, enabled: boolean) {
  flag.enabled = enabled;
  if (enabled && (flag.rollout[0] ?? 0) === 0) {
    flag.rollout = [25];
  }
  notice.value = `${enabled ? "Enabled" : "Disabled"} flag "${flag.key}".`;
}

function requestDelete(flag: FeatureFlagItem) {
  pendingDelete.value = flag;
  deleteOpen.value = true;
}

function confirmDelete() {
  if (!pendingDelete.value) return;
  const removed = pendingDelete.value;
  flags.value = flags.value.filter((item) => item.id !== removed.id);
  deleteOpen.value = false;
  pendingDelete.value = null;
  notice.value = `Deleted flag "${removed.key}" from this preview.`;
}
</script>

<template>
  <section aria-label="Feature flags" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Feature flags</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Control progressive rollouts by environment with instant kill switches and percentage
          targeting.
        </p>
      </div>
      <CreateFeatureFlagDialog :existing-keys="existingKeys" @create="handleCreate" />
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <Tabs v-model="activeEnv">
      <TabsList>
        <TabsTrigger value="All">All</TabsTrigger>
        <TabsTrigger value="Production">Production</TabsTrigger>
        <TabsTrigger value="Preview">Preview</TabsTrigger>
        <TabsTrigger value="Development">Development</TabsTrigger>
      </TabsList>
    </Tabs>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <FlagIcon aria-hidden="true" class="size-4 text-muted-foreground" />
          Flag registry
        </FrameTitle>
        <FrameDescription>
          Showing {{ visibleFlags.length }} of {{ flags.length }} feature flags.
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul
          v-if="visibleFlags.length"
          aria-label="Feature flags list"
          class="divide-y divide-border"
        >
          <li v-for="flag in visibleFlags" :key="flag.id" class="space-y-3 py-4">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div class="min-w-0 space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <InlineCopyText
                    :value="flag.key"
                    size="sm"
                    :labels="{ copyAction: `Copy ${flag.key}`, copied: 'Flag key copied' }"
                  >
                    {{ flag.key }}
                  </InlineCopyText>
                  <Badge variant="secondary">{{ flag.environment }}</Badge>
                </div>
                <p class="text-xs text-muted-foreground">{{ flag.description }}</p>
              </div>

              <div class="flex items-center gap-3">
                <StatusBadge variant="outline" :color="flag.enabled ? 'green' : 'gray'">
                  {{ flag.enabled ? `${flag.rollout[0]}% rollout` : "Off" }}
                </StatusBadge>
                <Switch
                  :model-value="flag.enabled"
                  :aria-label="`Toggle ${flag.key}`"
                  @update:model-value="toggleFlag(flag, $event)"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  :aria-label="`Delete ${flag.key}`"
                  @click="requestDelete(flag)"
                >
                  <Trash2Icon aria-hidden="true" class="size-4 text-muted-foreground" />
                </Button>
              </div>
            </div>

            <div class="max-w-md pt-1">
              <Slider
                v-model="flag.rollout"
                :min="0"
                :max="100"
                :step="5"
                :disabled="!flag.enabled"
              />
            </div>
          </li>
        </ul>
        <p v-else role="status" class="py-12 text-center text-sm text-muted-foreground">
          No feature flags in this environment.
        </p>
      </FramePanel>
      <FrameFooter aria-live="polite">
        {{ visibleFlags.length }} {{ visibleFlags.length === 1 ? "flag" : "flags" }}
      </FrameFooter>
    </Frame>

    <DeleteResource
      v-model:open="deleteOpen"
      resource-type="feature flag"
      :resource-name="pendingDelete?.key ?? ''"
      delete-button-text="Delete flag"
      @delete="confirmDelete"
    >
      <template #description>
        Clients evaluating
        <strong class="font-mono font-medium text-foreground">{{ pendingDelete?.key }}</strong>
        will receive their fallback default value immediately.
      </template>
    </DeleteResource>
  </section>
</template>

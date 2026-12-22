<script setup lang="ts">
import { computed, ref, shallowRef, useId } from "vue";
import { EyeIcon, EyeOffIcon, SearchIcon, TerminalIcon, Trash2Icon } from "@lucide/vue";
import { Copy } from "@/components/copy";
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
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AddEnvVariableDialog, { type EnvTarget } from "./AddEnvVariableDialog.vue";

interface EnvVariableItem {
  id: string;
  key: string;
  value: string;
  environments: EnvTarget[];
  updatedAt: string;
}

const searchId = useId();
const query = shallowRef("");
const selectedEnv = shallowRef<"All" | EnvTarget>("All");
const revealedIds = ref<string[]>([]);
const pendingDelete = shallowRef<EnvVariableItem | null>(null);
const deleteOpen = shallowRef(false);
const notice = shallowRef("");

const envFilters: ("All" | EnvTarget)[] = ["All", "Production", "Preview", "Development"];

const variables = ref<EnvVariableItem[]>([
  {
    id: "env-1",
    key: "DATABASE_URL",
    value: "postgres://propshow:s3cr3t@db.internal:5432/app",
    environments: ["Production", "Preview"],
    updatedAt: "Updated 2 days ago",
  },
  {
    id: "env-2",
    key: "STRIPE_WEBHOOK_SECRET",
    value: "whsec_4f82c91a7e3b60d15f2e9c4a8b7d1024",
    environments: ["Production"],
    updatedAt: "Updated 5 days ago",
  },
  {
    id: "env-3",
    key: "PUBLIC_API_BASE_URL",
    value: "https://api.example.com/v2",
    environments: ["Production", "Preview", "Development"],
    updatedAt: "Updated last week",
  },
  {
    id: "env-4",
    key: "RESEND_API_KEY",
    value: "re_9c14b2f8_example_preview_key_0192",
    environments: ["Preview", "Development"],
    updatedAt: "Updated 2 weeks ago",
  },
]);

const existingKeys = computed(() => variables.value.map((item) => item.key));

const visibleVariables = computed(() => {
  const term = query.value.trim().toLowerCase();
  return variables.value.filter((item) => {
    const matchesEnv = selectedEnv.value === "All" || item.environments.includes(selectedEnv.value);
    const matchesQuery = !term || item.key.toLowerCase().includes(term);
    return matchesEnv && matchesQuery;
  });
});

const allVisibleRevealed = computed(
  () =>
    visibleVariables.value.length > 0 &&
    visibleVariables.value.every((item) => revealedIds.value.includes(item.id)),
);

function isRevealed(id: string) {
  return revealedIds.value.includes(id);
}

function toggleReveal(id: string) {
  if (isRevealed(id)) {
    revealedIds.value = revealedIds.value.filter((item) => item !== id);
  } else {
    revealedIds.value = [...revealedIds.value, id];
  }
}

function toggleRevealAll() {
  if (allVisibleRevealed.value) {
    revealedIds.value = [];
  } else {
    revealedIds.value = visibleVariables.value.map((item) => item.id);
  }
}

function handleAdd(payload: { key: string; value: string; environments: EnvTarget[] }) {
  variables.value.unshift({
    id: `env-${Date.now()}`,
    key: payload.key,
    value: payload.value,
    environments: payload.environments,
    updatedAt: "Added just now",
  });
  notice.value = `${payload.key} was added for this preview. Trigger a new deployment to apply changes.`;
}

function requestDelete(item: EnvVariableItem) {
  pendingDelete.value = item;
  deleteOpen.value = true;
}

function confirmDelete() {
  if (!pendingDelete.value) return;
  const removed = pendingDelete.value;
  variables.value = variables.value.filter((item) => item.id !== removed.id);
  revealedIds.value = revealedIds.value.filter((id) => id !== removed.id);
  deleteOpen.value = false;
  pendingDelete.value = null;
  notice.value = `${removed.key} was deleted from this preview.`;
}

function envColor(env: EnvTarget) {
  if (env === "Production") return "green";
  if (env === "Preview") return "blue";
  return "purple";
}
</script>

<template>
  <section aria-label="Environment variables" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Environment variables</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Manage encrypted secrets and configuration values across deployment targets.
        </p>
      </div>
      <AddEnvVariableDialog :existing-keys="existingKeys" @add="handleAdd" />
    </header>

    <InlineTip variant="info" label="Deployment required" class="w-full">
      Changes to environment variables take effect on the next build or redeploy.
    </InlineTip>

    <Frame>
      <FrameHeader class="min-w-0 gap-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <FrameTitle class="flex items-center gap-2">
              <TerminalIcon aria-hidden="true" class="size-4" />
              Project variables
            </FrameTitle>
            <FrameDescription>{{ variables.length }} configured variables</FrameDescription>
          </div>
          <Button
            v-if="visibleVariables.length"
            type="button"
            variant="outline"
            size="sm"
            @click="toggleRevealAll"
          >
            <EyeOffIcon v-if="allVisibleRevealed" aria-hidden="true" class="size-3.5" />
            <EyeIcon v-else aria-hidden="true" class="size-3.5" />
            {{ allVisibleRevealed ? "Hide all" : "Reveal all" }}
          </Button>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Tabs v-model="selectedEnv" class="w-full sm:w-auto">
            <TabsList
              aria-label="Filter by environment"
              class="grid h-auto w-full grid-cols-2 sm:inline-flex sm:h-9 sm:w-auto"
            >
              <TabsTrigger v-for="env in envFilters" :key="env" :value="env">
                {{ env }}
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div class="relative w-full sm:max-w-64">
            <label :for="searchId" class="sr-only">Search variables</label>
            <SearchIcon
              aria-hidden="true"
              class="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground"
            />
            <Input
              :id="searchId"
              v-model="query"
              type="search"
              placeholder="Search keys…"
              class="pl-9"
            />
          </div>
        </div>
      </FrameHeader>

      <FramePanel class="py-0">
        <ul
          v-if="visibleVariables.length"
          aria-label="Variables list"
          class="divide-y divide-border"
        >
          <li
            v-for="item in visibleVariables"
            :key="item.id"
            class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="min-w-0 flex-1 space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <InlineCopyText
                  :value="item.key"
                  variant="mono"
                  size="sm"
                  class="max-w-full"
                  :labels="{ copyAction: `Copy key ${item.key}`, copied: 'Key copied' }"
                >
                  {{ item.key }}
                </InlineCopyText>
                <div class="flex flex-wrap gap-1.5">
                  <StatusBadge
                    v-for="env in item.environments"
                    :key="env"
                    variant="outline"
                    :color="envColor(env)"
                  >
                    {{ env }}
                  </StatusBadge>
                </div>
              </div>
              <div
                class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground"
              >
                <code class="min-w-0 break-all font-mono text-xs text-foreground/90">
                  {{ isRevealed(item.id) ? item.value : "••••••••••••••••••••" }}
                </code>
                <span>{{ item.updatedAt }}</span>
              </div>
            </div>

            <div class="flex items-center justify-end gap-1.5 sm:shrink-0">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                :aria-label="isRevealed(item.id) ? `Hide ${item.key}` : `Reveal ${item.key}`"
                @click="toggleReveal(item.id)"
              >
                <EyeOffIcon
                  v-if="isRevealed(item.id)"
                  aria-hidden="true"
                  class="size-4 text-muted-foreground"
                />
                <EyeIcon v-else aria-hidden="true" class="size-4 text-muted-foreground" />
              </Button>
              <Copy
                :content="item.value"
                hide-content-in-tooltip
                size="sm"
                variant="ghost"
                :copy-tooltip-text="`Copy value for ${item.key}`"
                copied-tooltip-text="Value copied"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                :aria-label="`Delete ${item.key}`"
                @click="requestDelete(item)"
              >
                <Trash2Icon aria-hidden="true" class="size-4 text-muted-foreground" />
              </Button>
            </div>
          </li>
        </ul>
        <p v-else role="status" class="py-12 text-center text-sm text-muted-foreground">
          No environment variables match the current filter.
        </p>
      </FramePanel>
      <FrameFooter aria-live="polite">
        Showing {{ visibleVariables.length }} of {{ variables.length }} variables
      </FrameFooter>
    </Frame>

    <p v-if="notice" role="status" class="text-sm text-muted-foreground">{{ notice }}</p>

    <DeleteResource
      v-model:open="deleteOpen"
      resource-type="environment variable"
      :resource-name="pendingDelete?.key ?? ''"
      @delete="confirmDelete"
    />
  </section>
</template>

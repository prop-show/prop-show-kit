<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { KeyRoundIcon, Trash2Icon, XIcon } from "@lucide/vue";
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import CreateApiKeyDialog, { type ApiKeyExpiry, type ApiKeyScope } from "./CreateApiKeyDialog.vue";

interface ApiKeyItem {
  id: string;
  name: string;
  prefix: string;
  scope: ApiKeyScope;
  lastUsed: string;
  expires: string;
  status: "Active" | "Expiring" | "Revoked";
}

const keys = ref<ApiKeyItem[]>([
  {
    id: "key-1",
    name: "Production deploy",
    prefix: "pk_live_8f3a…29c1",
    scope: "Deploy",
    lastUsed: "2 minutes ago",
    expires: "In 74 days",
    status: "Active",
  },
  {
    id: "key-2",
    name: "Analytics reader",
    prefix: "pk_live_4b9e…7d04",
    scope: "Read-only",
    lastUsed: "Yesterday",
    expires: "In 5 days",
    status: "Expiring",
  },
  {
    id: "key-3",
    name: "Legacy CLI token",
    prefix: "pk_live_1c02…91af",
    scope: "Full access",
    lastUsed: "38 days ago",
    expires: "Expired",
    status: "Revoked",
  },
]);

const newlyCreatedToken = shallowRef<{ name: string; secret: string } | null>(null);
const pendingDelete = shallowRef<ApiKeyItem | null>(null);
const deleteOpen = shallowRef(false);
const notice = shallowRef("");

const existingNames = computed(() => keys.value.map((item) => item.name));
const activeCount = computed(() => keys.value.filter((item) => item.status !== "Revoked").length);

function createSampleSecret() {
  const bytes = new Uint8Array(12);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let index = 0; index < bytes.length; index++) {
      bytes[index] = Math.floor(Math.random() * 256);
    }
  }
  const hex = Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("");
  return `pk_live_${hex}`;
}

function handleCreate(payload: { name: string; scope: ApiKeyScope; expiry: ApiKeyExpiry }) {
  const secret = createSampleSecret();
  const prefix = `${secret.slice(0, 12)}…${secret.slice(-4)}`;
  keys.value.unshift({
    id: `key-${Date.now()}`,
    name: payload.name,
    prefix,
    scope: payload.scope,
    lastUsed: "Never used",
    expires: payload.expiry === "Never" ? "No expiration" : `In ${payload.expiry}`,
    status: "Active",
  });
  newlyCreatedToken.value = { name: payload.name, secret };
  notice.value = `${payload.name} was created for this preview. Copy the token now—it will not be shown again.`;
}

function requestDelete(item: ApiKeyItem) {
  pendingDelete.value = item;
  deleteOpen.value = true;
}

function confirmDelete() {
  if (!pendingDelete.value) return;
  const removed = pendingDelete.value;
  keys.value = keys.value.filter((item) => item.id !== removed.id);
  if (newlyCreatedToken.value?.name === removed.name) {
    newlyCreatedToken.value = null;
  }
  deleteOpen.value = false;
  pendingDelete.value = null;
  notice.value = `${removed.name} was revoked and removed from this preview.`;
}

function statusColor(status: ApiKeyItem["status"]) {
  if (status === "Active") return "green";
  if (status === "Expiring") return "orange";
  return "gray";
}
</script>

<template>
  <section aria-label="API keys" class="w-full max-w-4xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">API keys</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Create scoped credentials for CI workflows and external tools.
        </p>
      </div>
      <CreateApiKeyDialog :existing-names="existingNames" @create="handleCreate" />
    </header>

    <InlineTip
      v-if="newlyCreatedToken"
      variant="warning"
      label="Save your secret key"
      class="w-full"
    >
      <div class="mt-2 min-w-0 space-y-3">
        <p class="text-xs leading-relaxed">
          This is the only time the full token for
          <strong class="font-medium text-foreground">{{ newlyCreatedToken.name }}</strong> will be
          displayed.
        </p>
        <div class="flex flex-wrap items-center gap-2 rounded-md border bg-background p-3 sm:py-2">
          <code class="min-w-0 flex-1 break-all font-mono text-xs text-foreground">{{
            newlyCreatedToken.secret
          }}</code>
          <div class="flex shrink-0 items-center gap-1">
            <Copy
              :content="newlyCreatedToken.secret"
              hide-content-in-tooltip
              size="sm"
              copy-tooltip-text="Copy secret key"
              copied-tooltip-text="Secret key copied"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Dismiss new key notice"
              @click="newlyCreatedToken = null"
            >
              <XIcon aria-hidden="true" class="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </InlineTip>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <KeyRoundIcon aria-hidden="true" class="size-4" />
          Workspace tokens
        </FrameTitle>
        <FrameDescription>
          {{ activeCount }} active {{ activeCount === 1 ? "key" : "keys" }} across your workspace.
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul v-if="keys.length" aria-label="API keys list" class="divide-y divide-border">
          <li
            v-for="item in keys"
            :key="item.id"
            class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <p class="text-sm font-medium">{{ item.name }}</p>
                <Badge variant="secondary">{{ item.scope }}</Badge>
              </div>
              <div
                class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground"
              >
                <InlineCopyText
                  :value="item.prefix"
                  size="xs"
                  :labels="{ copyAction: `Copy ${item.name} prefix`, copied: 'Prefix copied' }"
                >
                  {{ item.prefix }}
                </InlineCopyText>
                <span>Last used {{ item.lastUsed }}</span>
                <span>{{ item.expires }}</span>
              </div>
            </div>

            <div class="flex items-center justify-between gap-2 sm:shrink-0 sm:justify-end">
              <StatusBadge variant="outline" :color="statusColor(item.status)">
                {{ item.status }}
              </StatusBadge>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                :aria-label="`Delete ${item.name}`"
                @click="requestDelete(item)"
              >
                <Trash2Icon aria-hidden="true" class="size-4 text-muted-foreground" />
              </Button>
            </div>
          </li>
        </ul>
        <p v-else role="status" class="py-12 text-center text-sm text-muted-foreground">
          No API keys yet. Create a key to authenticate scripts or CI pipelines.
        </p>
      </FramePanel>
      <FrameFooter aria-live="polite">
        Showing {{ keys.length }} {{ keys.length === 1 ? "key" : "keys" }}
      </FrameFooter>
    </Frame>

    <p v-if="notice" role="status" class="text-sm text-muted-foreground">{{ notice }}</p>

    <DeleteResource
      v-model:open="deleteOpen"
      resource-type="API key"
      :resource-name="pendingDelete?.name ?? ''"
      delete-button-text="Revoke & delete"
      @delete="confirmDelete"
    >
      <template #description>
        Any requests authenticating with
        <strong class="break-all font-medium text-foreground">{{ pendingDelete?.name }}</strong>
        will fail immediately. This action cannot be undone.
      </template>
    </DeleteResource>
  </section>
</template>

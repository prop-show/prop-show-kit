<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { BlocksIcon, Link2Icon, Settings2Icon, Unlink2Icon } from "@lucide/vue";
import { DeleteResource } from "@/components/delete-resource";
import { InlineTip } from "@/components/inline-tip";
import { LayerCard, LayerCardPrimary, LayerCardSecondary } from "@/components/layer-card";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ConfigureIntegrationDialog, {
  type IntegrationConfigTarget,
} from "./ConfigureIntegrationDialog.vue";

interface IntegrationItem {
  id: string;
  name: string;
  category: "Source" | "Notifications" | "Monitoring";
  description: string;
  connected: boolean;
  scopes: string[];
  channel: string;
  autoSync: boolean;
}

const integrations = ref<IntegrationItem[]>([
  {
    id: "int-github",
    name: "GitHub",
    category: "Source",
    description: "Trigger preview builds on pull requests and post commit statuses.",
    connected: true,
    scopes: ["repo:status", "deployments:write"],
    channel: "prop-show/prop-show-kit",
    autoSync: true,
  },
  {
    id: "int-slack",
    name: "Slack",
    category: "Notifications",
    description: "Stream deployment alerts, spend warnings, and incident notices to channels.",
    connected: true,
    scopes: ["chat:write", "channels:read"],
    channel: "#ops-deployments",
    autoSync: true,
  },
  {
    id: "int-linear",
    name: "Linear",
    category: "Notifications",
    description: "Link failed builds and rollbacks directly to engineering issues.",
    connected: false,
    scopes: ["issues:write"],
    channel: "ENG",
    autoSync: false,
  },
  {
    id: "int-sentry",
    name: "Sentry",
    category: "Monitoring",
    description: "Upload source maps on release and correlate errors with deployments.",
    connected: true,
    scopes: ["project:releases", "org:read"],
    channel: "propshow-web",
    autoSync: true,
  },
]);

const filterTab = shallowRef<"all" | "connected" | "available">("all");
const activeConfig = shallowRef<IntegrationConfigTarget | null>(null);
const configOpen = shallowRef(false);
const pendingDisconnect = shallowRef<IntegrationItem | null>(null);
const disconnectOpen = shallowRef(false);
const notice = shallowRef("");

const visibleIntegrations = computed(() => {
  if (filterTab.value === "connected") {
    return integrations.value.filter((item) => item.connected);
  }
  if (filterTab.value === "available") {
    return integrations.value.filter((item) => !item.connected);
  }
  return integrations.value;
});

function connect(item: IntegrationItem) {
  item.connected = true;
  item.autoSync = true;
  notice.value = `Connected ${item.name} (${item.channel}) to this preview workspace.`;
}

function openConfigure(item: IntegrationItem) {
  activeConfig.value = {
    id: item.id,
    name: item.name,
    channel: item.channel,
    autoSync: item.autoSync,
  };
  configOpen.value = true;
}

function handleSaveConfig(payload: { id: string; channel: string; autoSync: boolean }) {
  const item = integrations.value.find((entry) => entry.id === payload.id);
  if (!item) return;
  item.channel = payload.channel;
  item.autoSync = payload.autoSync;
  notice.value = `Updated ${item.name} settings (${item.channel}).`;
}

function requestDisconnect(item: IntegrationItem) {
  pendingDisconnect.value = item;
  disconnectOpen.value = true;
}

function confirmDisconnect() {
  if (!pendingDisconnect.value) return;
  const target = pendingDisconnect.value;
  target.connected = false;
  target.autoSync = false;
  disconnectOpen.value = false;
  pendingDisconnect.value = null;
  notice.value = `Disconnected ${target.name} from this preview workspace.`;
}
</script>

<template>
  <section aria-label="Integrations" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Integrations</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Connect source providers, chat channels, and error tracking tools to automate workflows.
        </p>
      </div>

      <Tabs v-model="filterTab">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="connected">Connected</TabsTrigger>
          <TabsTrigger value="available">Available</TabsTrigger>
        </TabsList>
      </Tabs>
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <div class="grid gap-4 md:grid-cols-2">
      <LayerCard v-for="item in visibleIntegrations" :key="item.id">
        <LayerCardPrimary class="space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <BlocksIcon aria-hidden="true" class="size-4 text-muted-foreground" />
                <h3 class="text-sm font-semibold">{{ item.name }}</h3>
                <Badge variant="secondary">{{ item.category }}</Badge>
              </div>
              <p class="text-sm text-muted-foreground">{{ item.description }}</p>
            </div>
            <StatusBadge variant="outline" :color="item.connected ? 'green' : 'gray'">
              {{ item.connected ? "Connected" : "Not connected" }}
            </StatusBadge>
          </div>

          <div class="flex flex-wrap gap-1.5">
            <Badge
              v-for="scope in item.scopes"
              :key="scope"
              variant="outline"
              class="font-mono text-xs"
            >
              {{ scope }}
            </Badge>
          </div>
        </LayerCardPrimary>

        <LayerCardSecondary class="flex flex-wrap items-center justify-between gap-3">
          <p class="text-xs text-muted-foreground">
            <template v-if="item.connected">
              Target: <span class="font-medium text-foreground">{{ item.channel }}</span> ·
              {{ item.autoSync ? "Auto-sync on" : "Manual sync" }}
            </template>
            <template v-else>Ready to authorize</template>
          </p>

          <div class="flex items-center gap-2">
            <template v-if="item.connected">
              <Button type="button" variant="outline" size="sm" @click="openConfigure(item)">
                <Settings2Icon aria-hidden="true" class="size-3.5" />
                Configure
              </Button>
              <Button type="button" variant="ghost" size="sm" @click="requestDisconnect(item)">
                <Unlink2Icon aria-hidden="true" class="size-3.5" />
                Disconnect
              </Button>
            </template>
            <Button v-else type="button" size="sm" @click="connect(item)">
              <Link2Icon aria-hidden="true" class="size-3.5" />
              Connect
            </Button>
          </div>
        </LayerCardSecondary>
      </LayerCard>
    </div>

    <ConfigureIntegrationDialog
      v-model:open="configOpen"
      :target="activeConfig"
      @save="handleSaveConfig"
    />

    <DeleteResource
      v-model:open="disconnectOpen"
      resource-type="integration"
      :resource-name="pendingDisconnect?.name ?? ''"
      delete-button-text="Disconnect"
      @delete="confirmDisconnect"
    >
      <template #description>
        Revoking
        <strong class="font-medium text-foreground">{{ pendingDisconnect?.name }}</strong>
        stops all automated syncs and webhook notifications for this provider.
      </template>
    </DeleteResource>
  </section>
</template>

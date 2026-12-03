<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { LoaderCircleIcon, PauseIcon, PlayIcon, SendIcon, WebhookIcon } from "@lucide/vue";
import { InlineCopyText } from "@/components/inline-copy-text";
import { InlineTip } from "@/components/inline-tip";
import { LayerCard, LayerCardPrimary, LayerCardSecondary } from "@/components/layer-card";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import CreateWebhookDialog, { type WebhookEventType } from "./CreateWebhookDialog.vue";

interface WebhookEndpoint {
  id: string;
  url: string;
  secret: string;
  events: WebhookEventType[];
  status: "Active" | "Failing" | "Paused";
  lastDelivery: string;
  lastResponse: string;
}

const endpoints = ref<WebhookEndpoint[]>([
  {
    id: "wh-1",
    url: "https://hooks.example.com/propshow/deployments",
    secret: "whsec_9a8f4c12e0b7d31f",
    events: ["deployment.ready", "deployment.failed"],
    status: "Active",
    lastDelivery: "3 minutes ago",
    lastResponse: "200 OK · 142 ms",
  },
  {
    id: "wh-2",
    url: "https://billing.example.com/webhooks/events",
    secret: "whsec_3e71b049c5a2f80d",
    events: ["invoice.paid", "member.invited"],
    status: "Failing",
    lastDelivery: "28 minutes ago",
    lastResponse: "502 Bad Gateway · 1.8 s",
  },
  {
    id: "wh-3",
    url: "https://staging.example.com/hooks/audit",
    secret: "whsec_7c20d8e4a1f6b932",
    events: ["member.invited"],
    status: "Paused",
    lastDelivery: "4 days ago",
    lastResponse: "200 OK · 98 ms",
  },
]);

const testingId = shallowRef<string | null>(null);
const notice = shallowRef("");

const existingUrls = computed(() => endpoints.value.map((item) => item.url.toLowerCase()));

function handleCreate(payload: { url: string; events: WebhookEventType[] }) {
  const randomSuffix = Math.random().toString(16).slice(2, 10);
  endpoints.value.unshift({
    id: `wh-${Date.now()}`,
    url: payload.url,
    secret: `whsec_${randomSuffix}a9b4c2e1`,
    events: payload.events,
    status: "Active",
    lastDelivery: "Never delivered",
    lastResponse: "Pending first event",
  });
  notice.value = `Added ${payload.url} to this preview. Send a test event to verify delivery.`;
}

function togglePause(endpoint: WebhookEndpoint) {
  if (endpoint.status === "Paused") {
    endpoint.status = "Active";
    notice.value = `Resumed deliveries for ${endpoint.url}.`;
  } else {
    endpoint.status = "Paused";
    notice.value = `Paused deliveries for ${endpoint.url}.`;
  }
}

function sendTest(endpoint: WebhookEndpoint) {
  if (testingId.value) return;
  testingId.value = endpoint.id;
  setTimeout(() => {
    const latency = 95 + Math.floor(Math.random() * 90);
    endpoint.status = "Active";
    endpoint.lastDelivery = "Just now";
    endpoint.lastResponse = `200 OK · ${latency} ms`;
    testingId.value = null;
    notice.value = `Simulated test delivery to ${endpoint.url} succeeded (200 OK in ${latency} ms).`;
  }, 450);
}

function statusColor(status: WebhookEndpoint["status"]) {
  if (status === "Active") return "green";
  if (status === "Failing") return "red";
  return "gray";
}
</script>

<template>
  <section aria-label="Webhooks" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Webhooks</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Subscribe external services to real-time workspace and deployment events.
        </p>
      </div>
      <CreateWebhookDialog :existing-urls="existingUrls" @create="handleCreate" />
    </header>

    <InlineTip variant="info" label="Verify signatures" class="w-full">
      Every delivery includes an
      <code class="break-all font-mono text-xs text-foreground">X-PropShow-Signature</code>
      HMAC-SHA256 header signed with each endpoint&apos;s secret.
    </InlineTip>

    <div class="space-y-4">
      <LayerCard v-for="endpoint in endpoints" :key="endpoint.id">
        <LayerCardPrimary class="gap-3 p-4">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div class="min-w-0 flex-1 space-y-2">
              <div class="flex min-w-0 items-center gap-2">
                <WebhookIcon aria-hidden="true" class="size-4 shrink-0 text-muted-foreground" />
                <InlineCopyText
                  :value="endpoint.url"
                  variant="mono-primary"
                  size="sm"
                  class="min-w-0 flex-1"
                  :labels="{ copyAction: 'Copy endpoint URL', copied: 'URL copied' }"
                >
                  {{ endpoint.url }}
                </InlineCopyText>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                <StatusBadge variant="outline" :color="statusColor(endpoint.status)">
                  {{ endpoint.status }}
                </StatusBadge>
                <Badge
                  v-for="eventName in endpoint.events"
                  :key="eventName"
                  variant="secondary"
                  class="font-mono text-[11px]"
                >
                  {{ eventName }}
                </Badge>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 sm:shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                :disabled="testingId !== null || endpoint.status === 'Paused'"
                @click="sendTest(endpoint)"
              >
                <LoaderCircleIcon
                  v-if="testingId === endpoint.id"
                  aria-hidden="true"
                  class="size-3.5 animate-spin motion-reduce:animate-none"
                />
                <SendIcon v-else aria-hidden="true" class="size-3.5" />
                {{ testingId === endpoint.id ? "Sending…" : "Send test" }}
              </Button>
              <Button type="button" variant="ghost" size="sm" @click="togglePause(endpoint)">
                <PlayIcon v-if="endpoint.status === 'Paused'" aria-hidden="true" class="size-3.5" />
                <PauseIcon v-else aria-hidden="true" class="size-3.5" />
                {{ endpoint.status === "Paused" ? "Resume" : "Pause" }}
              </Button>
            </div>
          </div>
        </LayerCardPrimary>
        <LayerCardSecondary
          class="flex-col items-start gap-1.5 text-xs font-normal sm:flex-row sm:items-center sm:justify-between"
        >
          <div class="flex min-w-0 max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span>Signing secret:</span>
            <InlineCopyText
              :value="endpoint.secret"
              size="xs"
              class="max-w-full"
              :labels="{ copyAction: 'Copy signing secret', copied: 'Signing secret copied' }"
            >
              {{ endpoint.secret }}
            </InlineCopyText>
          </div>
          <span class="break-words">
            Last delivery: {{ endpoint.lastDelivery }} · {{ endpoint.lastResponse }}
          </span>
        </LayerCardSecondary>
      </LayerCard>
    </div>

    <p v-if="notice" role="status" class="text-sm text-muted-foreground">{{ notice }}</p>
  </section>
</template>

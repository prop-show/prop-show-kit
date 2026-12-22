<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { BellRingIcon, Trash2Icon } from "@lucide/vue";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/components/frame";
import { InlineTip } from "@/components/inline-tip";
import { Slider } from "@/components/slider";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import CreateAlertRuleDialog, {
  type AlertChannel,
  type AlertMetric,
} from "./CreateAlertRuleDialog.vue";

interface AlertRule {
  id: string;
  name: string;
  metric: AlertMetric;
  unit: string;
  threshold: number[];
  max: number;
  channel: AlertChannel;
  enabled: boolean;
  status: "Healthy" | "Triggered" | "Muted";
}

const rules = ref<AlertRule[]>([
  {
    id: "rule-1",
    name: "Production 5xx spike",
    metric: "5xx error rate",
    unit: "%",
    threshold: [3],
    max: 25,
    channel: "PagerDuty",
    enabled: true,
    status: "Healthy",
  },
  {
    id: "rule-2",
    name: "Edge API P95 latency",
    metric: "P95 latency",
    unit: "ms",
    threshold: [450],
    max: 1000,
    channel: "Slack #ops",
    enabled: true,
    status: "Triggered",
  },
  {
    id: "rule-3",
    name: "Budget utilization warning",
    metric: "Monthly spend",
    unit: "%",
    threshold: [85],
    max: 100,
    channel: "Email on-call",
    enabled: false,
    status: "Muted",
  },
]);

const notice = shallowRef("");

const activeCount = computed(() => rules.value.filter((rule) => rule.enabled).length);

function handleCreate(payload: {
  name: string;
  metric: AlertMetric;
  threshold: number;
  channel: AlertChannel;
}) {
  const unit = payload.metric === "P95 latency" ? "ms" : "%";
  const max = payload.metric === "P95 latency" ? 1000 : 100;
  rules.value.unshift({
    id: `rule-${Date.now()}`,
    name: payload.name,
    metric: payload.metric,
    unit,
    threshold: [payload.threshold],
    max,
    channel: payload.channel,
    enabled: true,
    status: "Healthy",
  });
  notice.value = `Created alert rule "${payload.name}" routed to ${payload.channel}.`;
}

function toggleRule(rule: AlertRule, enabled: boolean) {
  rule.enabled = enabled;
  rule.status = enabled ? "Healthy" : "Muted";
  notice.value = `${enabled ? "Enabled" : "Muted"} "${rule.name}".`;
}

function removeRule(rule: AlertRule) {
  rules.value = rules.value.filter((item) => item.id !== rule.id);
  notice.value = `Removed alert rule "${rule.name}" from this preview.`;
}

function statusColor(status: AlertRule["status"]) {
  if (status === "Healthy") return "green";
  if (status === "Triggered") return "red";
  return "gray";
}
</script>

<template>
  <section aria-label="Alert rules" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Alert rules</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Set threshold triggers for latency, error rate, and spend with per-rule notification
          routing.
        </p>
      </div>
      <CreateAlertRuleDialog @create="handleCreate" />
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <BellRingIcon aria-hidden="true" class="size-4 text-muted-foreground" />
          Active alert policies
        </FrameTitle>
        <FrameDescription>
          {{ activeCount }} of {{ rules.length }} rules actively monitoring workspace telemetry.
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul v-if="rules.length" aria-label="Alert rules list" class="divide-y divide-border">
          <li v-for="rule in rules" :key="rule.id" class="space-y-3 py-4">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <p class="text-sm font-medium">{{ rule.name }}</p>
                  <Badge variant="secondary">{{ rule.metric }}</Badge>
                  <Badge variant="outline">{{ rule.channel }}</Badge>
                </div>
                <p class="text-xs text-muted-foreground">
                  Triggers when {{ rule.metric.toLowerCase() }} exceeds
                  <span class="font-mono font-medium text-foreground">
                    {{ rule.threshold[0] }}{{ rule.unit }}
                  </span>
                </p>
              </div>

              <div class="flex items-center gap-3">
                <StatusBadge variant="outline" :color="statusColor(rule.status)">
                  {{ rule.status }}
                </StatusBadge>
                <Switch
                  :model-value="rule.enabled"
                  :aria-label="`Toggle ${rule.name}`"
                  @update:model-value="toggleRule(rule, $event)"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  :aria-label="`Delete ${rule.name}`"
                  @click="removeRule(rule)"
                >
                  <Trash2Icon aria-hidden="true" class="size-4 text-muted-foreground" />
                </Button>
              </div>
            </div>

            <div class="max-w-md pt-1">
              <Slider
                v-model="rule.threshold"
                :min="1"
                :max="rule.max"
                :step="rule.unit === 'ms' ? 25 : 1"
                :disabled="!rule.enabled"
              />
            </div>
          </li>
        </ul>
        <p v-else role="status" class="py-12 text-center text-sm text-muted-foreground">
          No alert rules configured. Create a rule to receive proactive incident alerts.
        </p>
      </FramePanel>
      <FrameFooter aria-live="polite">
        Showing {{ rules.length }} {{ rules.length === 1 ? "rule" : "rules" }}
      </FrameFooter>
    </Frame>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, shallowRef, useId, watch } from "vue";
import { PlusIcon } from "@lucide/vue";
import { LayerDialog } from "@/components/layer-dialog";
import { Slider } from "@/components/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type AlertMetric = "5xx error rate" | "P95 latency" | "Monthly spend";
export type AlertChannel = "Slack #ops" | "Email on-call" | "PagerDuty";

const emit = defineEmits<{
  create: [
    payload: { name: string; metric: AlertMetric; threshold: number; channel: AlertChannel },
  ];
}>();

const formId = useId();
const open = shallowRef(false);
const name = shallowRef("");
const metric = shallowRef<AlertMetric>("5xx error rate");
const threshold = ref<number[]>([5]);
const channel = shallowRef<AlertChannel>("Slack #ops");

const canSubmit = computed(() => !!name.value.trim());

watch(open, (isOpen) => {
  if (!isOpen) {
    name.value = "";
    metric.value = "5xx error rate";
    threshold.value = [5];
    channel.value = "Slack #ops";
  }
});

function submit() {
  if (!canSubmit.value) return;
  emit("create", {
    name: name.value.trim(),
    metric: metric.value,
    threshold: threshold.value[0] ?? 5,
    channel: channel.value,
  });
  open.value = false;
}
</script>

<template>
  <LayerDialog
    v-model:open="open"
    title="Create alert rule"
    description="Notify your team when workspace telemetry crosses a threshold."
    action-label="Create rule"
    action-type="submit"
    :form="formId"
    :action-disabled="!canSubmit"
  >
    <template #trigger>
      <Button type="button">
        <PlusIcon aria-hidden="true" class="size-4" />
        New alert rule
      </Button>
    </template>

    <form :id="formId" class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label for="alert-rule-name">Rule name</Label>
        <Input id="alert-rule-name" v-model="name" placeholder="Checkout API errors" />
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div class="space-y-2">
          <Label for="alert-rule-metric">Metric</Label>
          <Select v-model="metric">
            <SelectTrigger id="alert-rule-metric" class="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5xx error rate">5xx error rate (%)</SelectItem>
              <SelectItem value="P95 latency">P95 latency (ms)</SelectItem>
              <SelectItem value="Monthly spend">Monthly spend (%)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div class="space-y-2">
          <Label for="alert-rule-channel">Notification channel</Label>
          <Select v-model="channel">
            <SelectTrigger id="alert-rule-channel" class="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Slack #ops">Slack #ops</SelectItem>
              <SelectItem value="Email on-call">Email on-call</SelectItem>
              <SelectItem value="PagerDuty">PagerDuty</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div class="space-y-2">
        <div class="flex items-center justify-between text-sm">
          <Label>Trigger threshold</Label>
          <span class="font-mono text-xs text-muted-foreground">{{ threshold[0] }}</span>
        </div>
        <Slider v-model="threshold" :min="1" :max="100" :step="1" />
      </div>
    </form>
  </LayerDialog>
</template>

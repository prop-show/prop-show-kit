<script setup lang="ts">
import { computed, ref, shallowRef, useId, watch } from "vue";
import { PlusIcon } from "@lucide/vue";
import { LayerDialog } from "@/components/layer-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type WebhookEventType =
  | "deployment.ready"
  | "deployment.failed"
  | "member.invited"
  | "invoice.paid";

const props = defineProps<{ existingUrls: string[] }>();
const emit = defineEmits<{
  create: [payload: { url: string; events: WebhookEventType[] }];
}>();

const formId = useId();
const open = shallowRef(false);
const url = shallowRef("");
const selectedEvents = ref<WebhookEventType[]>(["deployment.ready", "deployment.failed"]);

const availableEvents: { value: WebhookEventType; label: string }[] = [
  { value: "deployment.ready", label: "Deployment ready" },
  { value: "deployment.failed", label: "Deployment failed" },
  { value: "member.invited", label: "Member invited" },
  { value: "invoice.paid", label: "Invoice paid" },
];

const urlError = computed(() => {
  const trimmed = url.value.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return "Endpoint URL must use https://.";
  } catch {
    return "Enter a valid HTTPS URL.";
  }
  if (props.existingUrls.includes(trimmed.toLowerCase())) {
    return "This webhook endpoint is already registered.";
  }
  return "";
});

const canSubmit = computed(
  () => !!url.value.trim() && !urlError.value && selectedEvents.value.length > 0,
);

watch(open, (isOpen) => {
  if (!isOpen) {
    url.value = "";
    selectedEvents.value = ["deployment.ready", "deployment.failed"];
  }
});

function setEvent(eventType: WebhookEventType, checked: boolean | "indeterminate") {
  if (checked === true) {
    if (!selectedEvents.value.includes(eventType)) {
      selectedEvents.value = [...selectedEvents.value, eventType];
    }
  } else {
    selectedEvents.value = selectedEvents.value.filter((item) => item !== eventType);
  }
}

function submit() {
  if (!canSubmit.value) return;
  emit("create", {
    url: url.value.trim(),
    events: [...selectedEvents.value],
  });
  open.value = false;
}
</script>

<template>
  <LayerDialog
    v-model:open="open"
    title="Add webhook endpoint"
    description="Receive real-time signed HTTP notifications when workspace events occur."
    action-label="Add endpoint"
    action-type="submit"
    :form="formId"
    :action-disabled="!canSubmit"
  >
    <template #trigger>
      <Button type="button">
        <PlusIcon aria-hidden="true" class="size-4" />
        Add endpoint
      </Button>
    </template>
    <form :id="formId" class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label :for="`${formId}-url`">Endpoint URL</Label>
        <Input
          :id="`${formId}-url`"
          v-model="url"
          name="webhook-url"
          type="url"
          placeholder="https://api.example.com/webhooks/propshow"
          autocomplete="off"
          required
          :aria-invalid="!!urlError || undefined"
          :aria-describedby="urlError ? `${formId}-url-error` : undefined"
        />
        <p
          v-if="urlError"
          :id="`${formId}-url-error`"
          role="alert"
          class="text-sm text-destructive"
        >
          {{ urlError }}
        </p>
      </div>

      <fieldset class="space-y-2">
        <legend class="text-sm font-medium">Subscribed events</legend>
        <div class="grid gap-2 sm:grid-cols-2">
          <Label
            v-for="item in availableEvents"
            :key="item.value"
            :for="`${formId}-event-${item.value}`"
            class="flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm font-normal transition-colors hover:bg-muted/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-muted/40"
          >
            <Checkbox
              :id="`${formId}-event-${item.value}`"
              :model-value="selectedEvents.includes(item.value)"
              @update:model-value="setEvent(item.value, $event)"
            />
            <span class="min-w-0 truncate">
              <span class="block text-xs font-medium">{{ item.label }}</span>
              <span class="block font-mono text-[11px] text-muted-foreground">{{
                item.value
              }}</span>
            </span>
          </Label>
        </div>
        <p v-if="selectedEvents.length === 0" role="alert" class="text-xs text-destructive">
          Select at least one event to subscribe to.
        </p>
      </fieldset>
    </form>
  </LayerDialog>
</template>

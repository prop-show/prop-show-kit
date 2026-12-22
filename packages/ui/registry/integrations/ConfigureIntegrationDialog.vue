<script setup lang="ts">
import { shallowRef, useId, watch } from "vue";
import { LayerDialog } from "@/components/layer-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export interface IntegrationConfigTarget {
  id: string;
  name: string;
  channel: string;
  autoSync: boolean;
}

const props = defineProps<{
  target: IntegrationConfigTarget | null;
}>();

const open = defineModel<boolean>("open", { default: false });

const emit = defineEmits<{
  save: [payload: { id: string; channel: string; autoSync: boolean }];
}>();

const formId = useId();
const channel = shallowRef("");
const autoSync = shallowRef(true);

watch(
  () => [open.value, props.target] as const,
  ([isOpen, target]) => {
    if (isOpen && target) {
      channel.value = target.channel;
      autoSync.value = target.autoSync;
    }
  },
  { immediate: true },
);

function submit() {
  if (!props.target) return;
  emit("save", {
    id: props.target.id,
    channel: channel.value.trim() || "default",
    autoSync: autoSync.value,
  });
  open.value = false;
}
</script>

<template>
  <LayerDialog
    v-model:open="open"
    :title="`Configure ${target?.name ?? 'integration'}`"
    description="Choose where events are routed and whether changes sync automatically."
    action-label="Save configuration"
    action-type="submit"
    :form="formId"
  >
    <form :id="formId" class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label for="integration-channel">Target workspace / channel</Label>
        <Input id="integration-channel" v-model="channel" placeholder="#deployments" />
      </div>

      <div class="flex items-center justify-between gap-4 rounded-lg border p-3">
        <div class="space-y-0.5">
          <Label for="integration-autosync">Automatic sync</Label>
          <p class="text-xs text-muted-foreground">
            Push deployment and alert events immediately without manual triggers.
          </p>
        </div>
        <Switch id="integration-autosync" v-model="autoSync" />
      </div>
    </form>
  </LayerDialog>
</template>

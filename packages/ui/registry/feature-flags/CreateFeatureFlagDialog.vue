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

export type FlagEnvironment = "Production" | "Preview" | "Development";

const props = defineProps<{ existingKeys: string[] }>();
const emit = defineEmits<{
  create: [
    payload: { key: string; description: string; environment: FlagEnvironment; rollout: number },
  ];
}>();

const formId = useId();
const open = shallowRef(false);
const key = shallowRef("");
const description = shallowRef("");
const environment = shallowRef<FlagEnvironment>("Production");
const rollout = ref<number[]>([25]);

const keyError = computed(() => {
  const trimmed = key.value.trim();
  if (!trimmed) return "";
  if (!/^[a-z0-9][a-z0-9-_]*$/.test(trimmed)) {
    return "Use lowercase letters, numbers, hyphens, or underscores.";
  }
  if (props.existingKeys.includes(trimmed)) {
    return "This flag key already exists.";
  }
  return "";
});

const canSubmit = computed(() => !!key.value.trim() && !keyError.value);

watch(open, (isOpen) => {
  if (!isOpen) {
    key.value = "";
    description.value = "";
    environment.value = "Production";
    rollout.value = [25];
  }
});

function submit() {
  if (!canSubmit.value) return;
  emit("create", {
    key: key.value.trim(),
    description: description.value.trim() || "Progressive rollout feature flag.",
    environment: environment.value,
    rollout: rollout.value[0] ?? 25,
  });
  open.value = false;
}
</script>

<template>
  <LayerDialog
    v-model:open="open"
    title="Create feature flag"
    description="Roll out capabilities gradually per environment without redeploying."
    action-label="Create flag"
    action-type="submit"
    :form="formId"
    :action-disabled="!canSubmit"
  >
    <template #trigger>
      <Button type="button">
        <PlusIcon aria-hidden="true" class="size-4" />
        New flag
      </Button>
    </template>

    <form :id="formId" class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label for="flag-key">Flag key</Label>
        <Input id="flag-key" v-model="key" placeholder="new-billing-drawer" autocomplete="off" />
        <p v-if="keyError" class="text-xs text-destructive">{{ keyError }}</p>
      </div>

      <div class="space-y-2">
        <Label for="flag-description">Description</Label>
        <Input
          id="flag-description"
          v-model="description"
          placeholder="Enable redesigned billing breakdown panel."
        />
      </div>

      <div class="space-y-2">
        <Label for="flag-env">Environment</Label>
        <Select v-model="environment">
          <SelectTrigger id="flag-env" class="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Production">Production</SelectItem>
            <SelectItem value="Preview">Preview</SelectItem>
            <SelectItem value="Development">Development</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div class="space-y-2">
        <div class="flex items-center justify-between text-sm">
          <Label>Initial rollout</Label>
          <span class="font-mono text-xs text-muted-foreground">{{ rollout[0] }}%</span>
        </div>
        <Slider v-model="rollout" :min="0" :max="100" :step="5" />
      </div>
    </form>
  </LayerDialog>
</template>

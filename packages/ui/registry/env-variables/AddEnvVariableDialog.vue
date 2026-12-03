<script setup lang="ts">
import { computed, ref, shallowRef, useId, watch } from "vue";
import { PlusIcon } from "@lucide/vue";
import { LayerDialog } from "@/components/layer-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type EnvTarget = "Production" | "Preview" | "Development";

const props = defineProps<{ existingKeys: string[] }>();
const emit = defineEmits<{
  add: [payload: { key: string; value: string; environments: EnvTarget[] }];
}>();

const formId = useId();
const open = shallowRef(false);
const keyName = shallowRef("");
const value = shallowRef("");
const environments = ref<EnvTarget[]>(["Production", "Preview"]);

const allTargets: EnvTarget[] = ["Production", "Preview", "Development"];

const normalizedKey = computed(() => keyName.value.trim().toUpperCase().replace(/\s+/g, "_"));

const keyError = computed(() => {
  if (!normalizedKey.value) return "";
  if (!/^[A-Z][A-Z0-9_]*$/.test(normalizedKey.value)) {
    return "Use uppercase letters, numbers, and underscores starting with a letter.";
  }
  if (props.existingKeys.includes(normalizedKey.value)) {
    return "An environment variable with this key already exists.";
  }
  return "";
});

const canSubmit = computed(
  () =>
    !!normalizedKey.value &&
    !!value.value.trim() &&
    environments.value.length > 0 &&
    !keyError.value,
);

watch(open, (isOpen) => {
  if (!isOpen) {
    keyName.value = "";
    value.value = "";
    environments.value = ["Production", "Preview"];
  }
});

function setTarget(target: EnvTarget, checked: boolean | "indeterminate") {
  if (checked === true) {
    if (!environments.value.includes(target)) {
      environments.value = [...environments.value, target];
    }
  } else {
    environments.value = environments.value.filter((item) => item !== target);
  }
}

function submit() {
  if (!canSubmit.value) return;
  emit("add", {
    key: normalizedKey.value,
    value: value.value.trim(),
    environments: [...environments.value],
  });
  open.value = false;
}
</script>

<template>
  <LayerDialog
    v-model:open="open"
    title="Add environment variable"
    description="Values are stored encrypted and injected at build and runtime."
    action-label="Save variable"
    action-type="submit"
    :form="formId"
    :action-disabled="!canSubmit"
  >
    <template #trigger>
      <Button type="button">
        <PlusIcon aria-hidden="true" class="size-4" />
        Add variable
      </Button>
    </template>
    <form :id="formId" class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label :for="`${formId}-key`">Key</Label>
        <Input
          :id="`${formId}-key`"
          v-model="keyName"
          name="env-key"
          placeholder="DATABASE_URL"
          autocomplete="off"
          :spellcheck="false"
          required
          class="font-mono"
          :aria-invalid="!!keyError || undefined"
          :aria-describedby="keyError ? `${formId}-key-error` : undefined"
        />
        <p
          v-if="keyError"
          :id="`${formId}-key-error`"
          role="alert"
          class="text-sm text-destructive"
        >
          {{ keyError }}
        </p>
      </div>

      <div class="space-y-2">
        <Label :for="`${formId}-value`">Value</Label>
        <Input
          :id="`${formId}-value`"
          v-model="value"
          name="env-value"
          placeholder="Paste secret or config value"
          autocomplete="off"
          :spellcheck="false"
          required
          class="font-mono"
        />
      </div>

      <fieldset class="space-y-2">
        <legend class="text-sm font-medium">Target environments</legend>
        <div class="flex flex-wrap gap-2">
          <Label
            v-for="target in allTargets"
            :key="target"
            :for="`${formId}-target-${target}`"
            class="flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm font-normal transition-colors hover:bg-muted/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-muted/50"
          >
            <Checkbox
              :id="`${formId}-target-${target}`"
              :model-value="environments.includes(target)"
              @update:model-value="setTarget(target, $event)"
            />
            <span>{{ target }}</span>
          </Label>
        </div>
        <p v-if="environments.length === 0" role="alert" class="text-xs text-destructive">
          Select at least one environment.
        </p>
      </fieldset>
    </form>
  </LayerDialog>
</template>

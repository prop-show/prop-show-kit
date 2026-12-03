<script setup lang="ts">
import { shallowRef, useId } from "vue";
import { Label } from "../../../ui/registry/ui-sdk/ui-sdk-label";
import { RadioGroup, RadioGroupItem } from "../../../ui/registry/ui-sdk/ui-sdk-radio-group";

const baseId = useId();
const density = shallowRef<string | null>("comfortable");

const options = [
  { value: "default", label: "Default" },
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
];
</script>

<template>
  <PreviewFrame>
    <RadioGroup v-model="density" name="density" aria-label="Layout density">
      <div v-for="option in options" :key="option.value" class="flex items-center gap-3">
        <RadioGroupItem :id="`${baseId}-${option.value}`" :value="option.value" />
        <Label :for="`${baseId}-${option.value}`">{{ option.label }}</Label>
      </div>
    </RadioGroup>
  </PreviewFrame>
</template>

<script setup lang="ts">
import {
  Progress as ProgressPrimitive,
  ProgressIndicator as ProgressIndicatorPrimitive,
  type NumberFormat,
  type ProgressOptions,
} from "@ui-sdk/vue/progress";
import { computed, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  modelValue?: number | null;
  value?: number | null;
  min?: number;
  max?: number;
  format?: NumberFormat;
  locale?: string;
  getValueLabel?: ProgressOptions["getValueLabel"];
  class?: HTMLAttributes["class"];
}>();

const resolvedValue = computed(() => {
  if (props.value !== undefined) return props.value;
  if (props.modelValue !== undefined) return props.modelValue;
  return 0;
});
</script>

<template>
  <ProgressPrimitive
    data-slot="progress"
    :value="resolvedValue"
    :min="props.min"
    :max="props.max"
    :format="props.format"
    :locale="props.locale"
    :get-value-label="props.getValueLabel"
    :class="cn('bg-primary/20 relative h-2 w-full overflow-hidden rounded-full', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot>
      <ProgressIndicatorPrimitive
        data-slot="progress-indicator"
        class="bg-primary h-full motion-safe:transition-[width] motion-safe:duration-200 data-indeterminate:w-1/3 data-indeterminate:animate-pulse"
      />
    </slot>
  </ProgressPrimitive>
</template>

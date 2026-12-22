<script setup lang="ts">
import {
  Slider as SliderPrimitive,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  type NumberFormat,
  type SliderValueChangeDetails,
  type SliderValueCommitDetails,
} from "@ui-sdk/vue/slider";
import { computed, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

type SliderValueType = number | number[];

const props = withDefaults(
  defineProps<{
    value?: SliderValueType;
    modelValue?: SliderValueType;
    defaultValue?: SliderValueType;
    min?: number;
    max?: number;
    step?: number;
    largeStep?: number;
    minStepsBetweenThumbs?: number;
    orientation?: "horizontal" | "vertical";
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    name?: string;
    form?: string;
    format?: NumberFormat;
    locale?: string;
    ariaLabel?: string;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
    min: 0,
    max: 100,
    step: 1,
    orientation: "horizontal",
    disabled: undefined,
    readOnly: undefined,
    required: undefined,
  },
);

const emit = defineEmits<{
  "update:value": [value: SliderValueType];
  "update:modelValue": [value: SliderValueType];
  valueChange: [value: SliderValueType, details: SliderValueChangeDetails];
  valueCommit: [value: SliderValueType, details: SliderValueCommitDetails];
}>();

const thumbCount = computed(() => {
  const current = props.value ?? props.modelValue ?? props.defaultValue;
  if (Array.isArray(current)) return Math.max(1, current.length);
  return 1;
});

function thumbLabel(index: number) {
  const label = props.ariaLabel;
  if (!label || thumbCount.value === 1) return label;
  if (index === 0) return `${label} minimum`;
  if (index === thumbCount.value - 1) return `${label} maximum`;
  return `${label} thumb ${index + 1}`;
}
</script>

<template>
  <SliderPrimitive
    data-slot="slider"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :min="props.min"
    :max="props.max"
    :step="props.step"
    :large-step="props.largeStep"
    :min-steps-between-thumbs="props.minStepsBetweenThumbs"
    :orientation="props.orientation"
    :disabled="props.disabled"
    :read-only="props.readOnly"
    :required="props.required"
    :name="props.name"
    :form="props.form"
    :format="props.format"
    :locale="props.locale"
    :aria-label="props.ariaLabel"
    :class="
      cn(
        'relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
        props.class,
      )
    "
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
    @value-commit="(value, details) => emit('valueCommit', value, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot>
      <SliderControl
        data-slot="slider-control"
        class="relative flex w-full items-center py-2 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:px-2 data-[orientation=vertical]:py-0"
      >
        <SliderTrack
          data-slot="slider-track"
          class="bg-muted relative grow overflow-visible rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
        >
          <SliderIndicator data-slot="slider-indicator" class="bg-primary rounded-full" />
          <SliderThumb
            v-for="(_, index) in thumbCount"
            :key="index"
            :index="index"
            :aria-label="thumbLabel(index)"
            data-slot="slider-thumb"
            class="border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm motion-safe:transition-[color,box-shadow] hover:ring-4 has-focus-visible:ring-4 focus-visible:ring-4 focus-visible:outline-hidden data-disabled:pointer-events-none"
          />
        </SliderTrack>
      </SliderControl>
    </slot>
  </SliderPrimitive>
</template>

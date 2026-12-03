<script setup lang="ts">
import { CircleIcon } from "@lucide/vue";
import { Radio as RadioPrimitive, RadioIndicator } from "@ui-sdk/vue/radio";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value: string;
    disabled?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
  },
);
</script>

<template>
  <RadioPrimitive
    data-slot="radio-group-item"
    :value="props.value"
    :disabled="props.disabled"
    :class="
      cn(
        'border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs motion-safe:transition-[color,box-shadow] outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <RadioIndicator
      data-slot="radio-group-indicator"
      class="relative flex items-center justify-center"
    >
      <slot>
        <CircleIcon
          aria-hidden="true"
          class="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2"
        />
      </slot>
    </RadioIndicator>
  </RadioPrimitive>
</template>

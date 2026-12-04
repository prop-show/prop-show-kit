<script setup lang="ts">
import { DatePickerInput as DatePickerInputPrimitive } from "@ui-sdk/vue/date-picker";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    end?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    end: undefined,
  },
);
</script>

<template>
  <DatePickerInputPrimitive
    data-slot="date-picker-input"
    :end="props.end"
    :class="
      cn(
        'h-9 w-36 min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs outline-none motion-safe:transition-[color,box-shadow] selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30',
        'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-invalid:border-destructive data-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 dark:data-invalid:ring-destructive/40',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
  </DatePickerInputPrimitive>
</template>

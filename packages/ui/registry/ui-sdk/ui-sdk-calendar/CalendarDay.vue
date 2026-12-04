<script setup lang="ts">
import { CalendarDay as CalendarDayPrimitive } from "@ui-sdk/vue/calendar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  value: string;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CalendarDayPrimitive
    data-slot="calendar-day"
    :value="props.value"
    :class="
      cn(
        'relative size-8 cursor-pointer rounded-md p-0 text-center align-middle text-sm font-normal outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring',
        'data-today:bg-accent data-today:font-medium data-today:text-accent-foreground',
        'data-selected:not-data-range-middle:bg-primary data-selected:not-data-range-middle:text-primary-foreground data-selected:not-data-range-middle:hover:bg-primary data-selected:not-data-range-middle:hover:text-primary-foreground',
        'data-range-start:rounded-e-none data-range-start:bg-primary data-range-start:text-primary-foreground data-range-end:rounded-s-none data-range-end:bg-primary data-range-end:text-primary-foreground data-range-start:data-range-end:rounded-md',
        'data-range-middle:rounded-none data-range-middle:bg-accent data-range-middle:text-accent-foreground data-range-middle:hover:bg-accent',
        'data-preview:bg-accent/70',
        'data-outside:text-muted-foreground data-outside:opacity-50',
        'data-disabled:pointer-events-none data-disabled:text-muted-foreground data-disabled:opacity-40 data-unavailable:line-through data-unavailable:opacity-40',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default" #default="part"><slot v-bind="part" /></template>
  </CalendarDayPrimitive>
</template>

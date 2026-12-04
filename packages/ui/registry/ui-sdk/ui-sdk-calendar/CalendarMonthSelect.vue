<script setup lang="ts">
import { CalendarMonthSelect as CalendarMonthSelectPrimitive } from "@ui-sdk/vue/calendar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CalendarMonthSelectPrimitive
    data-slot="calendar-month-select"
    :class="
      cn(
        'h-7 rounded-md border border-input bg-background px-2 text-xs font-medium shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default" #default="part"><slot v-bind="part" /></template>
  </CalendarMonthSelectPrimitive>
</template>

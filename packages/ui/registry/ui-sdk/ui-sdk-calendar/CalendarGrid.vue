<script setup lang="ts">
import { CalendarGrid as CalendarGridPrimitive } from "@ui-sdk/vue/calendar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import CalendarWeekdays from "./CalendarWeekdays.vue";
import CalendarWeeks from "./CalendarWeeks.vue";

const props = withDefaults(
  defineProps<{
    offset?: number;
    class?: HTMLAttributes["class"];
  }>(),
  {
    offset: 0,
  },
);
</script>

<template>
  <CalendarGridPrimitive
    data-slot="calendar-grid"
    :offset="props.offset"
    :class="cn('w-full border-collapse', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <CalendarWeekdays />
        <CalendarWeeks />
      </slot>
    </template>
  </CalendarGridPrimitive>
</template>

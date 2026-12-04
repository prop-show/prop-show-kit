<script setup lang="ts">
import { CalendarWeeks as CalendarWeeksPrimitive } from "@ui-sdk/vue/calendar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import CalendarDay from "./CalendarDay.vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CalendarWeeksPrimitive data-slot="calendar-weeks" :class="cn(props.class)">
    <template #default="{ cell }">
      <slot :cell="cell">
        <CalendarDay :value="cell.date" />
      </slot>
    </template>
  </CalendarWeeksPrimitive>
</template>

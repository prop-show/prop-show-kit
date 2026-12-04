<script setup lang="ts">
import { CalendarWeekdays as CalendarWeekdaysPrimitive } from "@ui-sdk/vue/calendar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import CalendarWeekday from "./CalendarWeekday.vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CalendarWeekdaysPrimitive data-slot="calendar-weekdays" :class="cn(props.class)">
    <template #default="{ index }">
      <slot :index="index">
        <CalendarWeekday :index="index" />
      </slot>
    </template>
  </CalendarWeekdaysPrimitive>
</template>

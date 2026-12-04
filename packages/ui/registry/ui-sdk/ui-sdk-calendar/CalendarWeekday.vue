<script setup lang="ts">
import { CalendarWeekday as CalendarWeekdayPrimitive } from "@ui-sdk/vue/calendar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  index: number;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CalendarWeekdayPrimitive
    data-slot="calendar-weekday"
    :index="props.index"
    :class="cn('w-8 pb-1 text-center text-[0.8rem] font-normal text-muted-foreground', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default" #default="part"><slot v-bind="part" /></template>
  </CalendarWeekdayPrimitive>
</template>

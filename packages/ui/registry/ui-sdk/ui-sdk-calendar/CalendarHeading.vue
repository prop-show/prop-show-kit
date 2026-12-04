<script setup lang="ts">
import { CalendarHeading as CalendarHeadingPrimitive } from "@ui-sdk/vue/calendar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CalendarHeadingPrimitive
    data-slot="calendar-heading"
    :class="cn('m-0 border-0 p-0 text-sm font-medium', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default" #default="part"><slot v-bind="part" /></template>
  </CalendarHeadingPrimitive>
</template>

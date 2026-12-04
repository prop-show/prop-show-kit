<script setup lang="ts">
import { DatePickerHint as DatePickerHintPrimitive } from "@ui-sdk/vue/date-picker";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <DatePickerHintPrimitive
    data-slot="date-picker-hint"
    :class="cn('text-xs text-muted-foreground', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default" #default="part"><slot v-bind="part" /></template>
  </DatePickerHintPrimitive>
</template>

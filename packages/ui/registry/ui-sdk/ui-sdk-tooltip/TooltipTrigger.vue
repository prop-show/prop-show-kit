<script setup lang="ts">
import {
  TooltipTrigger as TooltipTriggerPrimitive,
  type TooltipController,
} from "@ui-sdk/vue/tooltip";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  payload?: unknown;
  controller?: TooltipController<any>;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <TooltipTriggerPrimitive
    data-slot="tooltip-trigger"
    :payload="props.payload"
    :controller="props.controller"
    :class="cn(props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </TooltipTriggerPrimitive>
</template>

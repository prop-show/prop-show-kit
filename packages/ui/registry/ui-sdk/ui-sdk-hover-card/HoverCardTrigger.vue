<script setup lang="ts">
import {
  HoverCardTrigger as HoverCardTriggerPrimitive,
  type HoverCardController,
} from "@ui-sdk/vue/hover-card";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  payload?: unknown;
  controller?: HoverCardController<any>;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <HoverCardTriggerPrimitive
    data-slot="hover-card-trigger"
    :payload="props.payload"
    :controller="props.controller"
    :class="cn(props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </HoverCardTriggerPrimitive>
</template>

<script setup lang="ts">
import type { ActionDetails } from "@ui-sdk/core";
import { DrawerClose as DrawerClosePrimitive } from "@ui-sdk/vue/drawer";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  value?: string;
  action?: (event: Event | undefined, details: ActionDetails) => unknown;
  onAction?: (event: Event | undefined, details: ActionDetails) => unknown;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <DrawerClosePrimitive
    data-slot="drawer-close"
    :value="props.value"
    :action="props.action"
    :on-action="props.onAction"
    :class="cn(props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </DrawerClosePrimitive>
</template>

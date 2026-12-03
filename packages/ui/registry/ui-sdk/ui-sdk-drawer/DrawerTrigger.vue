<script setup lang="ts">
import { DrawerTrigger as DrawerTriggerPrimitive, type DrawerController } from "@ui-sdk/vue/drawer";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    disabled?: boolean;
    focusableWhenDisabled?: boolean;
    payload?: unknown;
    shortcut?: string;
    controller?: DrawerController<any, any>;
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
    focusableWhenDisabled: undefined,
    payload: undefined,
    shortcut: undefined,
    controller: undefined,
  },
);
</script>

<template>
  <DrawerTriggerPrimitive
    data-slot="drawer-trigger"
    :disabled="props.disabled"
    :focusable-when-disabled="props.focusableWhenDisabled"
    :payload="props.payload"
    :shortcut="props.shortcut"
    :controller="props.controller"
    :class="cn(props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </DrawerTriggerPrimitive>
</template>

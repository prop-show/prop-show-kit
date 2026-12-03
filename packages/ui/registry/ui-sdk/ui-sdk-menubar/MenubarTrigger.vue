<script setup lang="ts">
import type { MenuController } from "@ui-sdk/core/menu";
import { MenuTrigger as MenuTriggerPrimitive } from "@ui-sdk/vue/menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    disabled?: boolean;
    focusableWhenDisabled?: boolean;
    payload?: unknown;
    shortcut?: string;
    controller?: MenuController<any>;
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
  <MenuTriggerPrimitive
    data-slot="menubar-trigger"
    :disabled="props.disabled"
    :focusable-when-disabled="props.focusableWhenDisabled"
    :payload="props.payload"
    :shortcut="props.shortcut"
    :controller="props.controller"
    :class="
      cn(
        'flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </MenuTriggerPrimitive>
</template>

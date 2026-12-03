<script setup lang="ts">
import type { MenuController } from "@ui-sdk/core/menu";
import { MenuContextTrigger as MenuContextTriggerPrimitive } from "@ui-sdk/vue/menu";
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
  <MenuContextTriggerPrimitive
    data-slot="context-menu-trigger"
    :disabled="props.disabled"
    :focusable-when-disabled="props.focusableWhenDisabled"
    :payload="props.payload"
    :shortcut="props.shortcut"
    :controller="props.controller"
    :class="cn(props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </MenuContextTriggerPrimitive>
</template>

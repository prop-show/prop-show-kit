<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import type { MenuController, MenuOpenChangeReason } from "@ui-sdk/core/menu";
import { MenuSub as MenuSubPrimitive } from "@ui-sdk/vue/menu";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: boolean;
    defaultOpen?: boolean;
    delay?: number;
    loop?: boolean;
    controller?: MenuController<any>;
    debug?: boolean;
  }>(),
  {
    open: undefined,
    modelValue: undefined,
    defaultOpen: undefined,
    delay: undefined,
    loop: undefined,
    controller: undefined,
    debug: undefined,
  },
);

const emit = defineEmits<{
  "update:open": [open: boolean];
  "update:modelValue": [open: boolean];
  openChange: [open: boolean, details: ChangeDetails<MenuOpenChangeReason>];
  openChangeComplete: [open: boolean];
}>();
</script>

<template>
  <MenuSubPrimitive
    data-slot="dropdown-menu-sub"
    :open="props.open"
    :model-value="props.modelValue"
    :default-open="props.defaultOpen"
    :delay="props.delay"
    :loop="props.loop"
    :controller="props.controller"
    :debug="props.debug"
    @update:open="emit('update:open', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @open-change="(open, details) => emit('openChange', open, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
  >
    <slot />
  </MenuSubPrimitive>
</template>

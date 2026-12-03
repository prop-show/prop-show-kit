<script setup lang="ts">
import type { MenubarController, MenubarOrientation } from "@ui-sdk/core/menubar";
import { Menubar as MenubarPrimitive } from "@ui-sdk/vue/menubar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    orientation?: MenubarOrientation;
    loop?: boolean;
    disabled?: boolean;
    modal?: boolean | "pointer";
    controller?: MenubarController;
    debug?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    orientation: undefined,
    loop: undefined,
    disabled: undefined,
    modal: undefined,
    controller: undefined,
    debug: undefined,
  },
);
</script>

<template>
  <MenubarPrimitive
    data-slot="menubar"
    :orientation="props.orientation"
    :loop="props.loop"
    :disabled="props.disabled"
    :modal="props.modal"
    :controller="props.controller"
    :debug="props.debug"
    :class="
      cn(
        'flex h-9 items-center gap-1 rounded-md border bg-background p-1 shadow-xs data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </MenubarPrimitive>
</template>

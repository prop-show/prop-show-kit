<script setup lang="ts">
import type { Anchor, Side } from "@ui-sdk/core";
import type { MenuContentProps } from "@ui-sdk/core/menu";
import { MenuContent as MenuContentPrimitive } from "@ui-sdk/vue/menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    side?: Side;
    align?: "start" | "center" | "end";
    sideOffset?: number;
    alignOffset?: number;
    collisionPadding?: number;
    arrowPadding?: number;
    anchor?: Anchor | string | null;
    finalFocus?: MenuContentProps["finalFocus"];
    keepMounted?: boolean;
    container?: Element | DocumentFragment | null;
    class?: HTMLAttributes["class"];
  }>(),
  {
    align: "start",
    alignOffset: -4,
    sideOffset: 8,
    keepMounted: undefined,
  },
);
</script>

<template>
  <MenuContentPrimitive
    data-slot="menubar-content"
    :side="props.side"
    :align="props.align"
    :side-offset="props.sideOffset"
    :align-offset="props.alignOffset"
    :collision-padding="props.collisionPadding"
    :arrow-padding="props.arrowPadding"
    :anchor="props.anchor"
    :final-focus="props.finalFocus"
    :keep-mounted="props.keepMounted"
    :container="props.container"
    :class="
      cn(
        'z-50 max-h-(--available-height) min-w-[12rem] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md outline-hidden motion-safe:data-open:animate-in motion-safe:data-open:fade-in-0 motion-safe:data-open:zoom-in-95 motion-safe:data-closed:animate-out motion-safe:data-closed:fade-out-0 motion-safe:data-closed:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </MenuContentPrimitive>
</template>

<script setup lang="ts">
import type { Anchor, Side } from "@ui-sdk/core";
import { NavigationMenuViewport as NavigationMenuViewportPrimitive } from "@ui-sdk/vue/navigation-menu";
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
    container?: Element | DocumentFragment | null;
    class?: HTMLAttributes["class"];
  }>(),
  {
    side: undefined,
    align: undefined,
    sideOffset: 6,
    alignOffset: undefined,
    collisionPadding: undefined,
    arrowPadding: undefined,
    anchor: undefined,
    container: undefined,
  },
);
</script>

<template>
  <NavigationMenuViewportPrimitive
    data-slot="navigation-menu-viewport"
    :side="props.side"
    :align="props.align"
    :side-offset="props.sideOffset"
    :align-offset="props.alignOffset"
    :collision-padding="props.collisionPadding"
    :arrow-padding="props.arrowPadding"
    :anchor="props.anchor"
    :container="props.container"
    :class="
      cn(
        'relative z-50 h-(--viewport-height) w-(--viewport-width) origin-(--transform-origin) overflow-hidden rounded-md border bg-popover text-popover-foreground shadow transition-[width,height] duration-200 outline-hidden motion-safe:data-open:animate-in motion-safe:data-open:fade-in-0 motion-safe:data-open:zoom-in-90 motion-safe:data-closed:animate-out motion-safe:data-closed:fade-out-0 motion-safe:data-closed:zoom-out-95 [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </NavigationMenuViewportPrimitive>
</template>

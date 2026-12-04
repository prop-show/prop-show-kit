<script setup lang="ts">
import type { Anchor, Side } from "@ui-sdk/core";
import { NavigationMenuContent as NavigationMenuContentPrimitive } from "@ui-sdk/vue/navigation-menu";
import { computed, type HTMLAttributes, inject } from "vue";
import { cn } from "@/lib/utils";
import { NAVIGATION_MENU_VIEWPORT_KEY } from "./context";

const props = withDefaults(
  defineProps<{
    side?: Side;
    align?: "start" | "center" | "end";
    sideOffset?: number;
    alignOffset?: number;
    collisionPadding?: number;
    arrowPadding?: number;
    anchor?: Anchor | string | null;
    keepMounted?: boolean;
    hiddenUntilFound?: boolean;
    container?: Element | DocumentFragment | null;
    class?: HTMLAttributes["class"];
  }>(),
  {
    side: undefined,
    align: undefined,
    sideOffset: undefined,
    alignOffset: undefined,
    collisionPadding: undefined,
    arrowPadding: undefined,
    anchor: undefined,
    keepMounted: undefined,
    hiddenUntilFound: undefined,
    container: undefined,
  },
);

const usesViewport = inject(
  NAVIGATION_MENU_VIEWPORT_KEY,
  computed(() => true),
);
</script>

<template>
  <NavigationMenuContentPrimitive
    data-slot="navigation-menu-content"
    :side="props.side"
    :align="props.align"
    :side-offset="props.sideOffset"
    :align-offset="props.alignOffset"
    :collision-padding="props.collisionPadding"
    :arrow-padding="props.arrowPadding"
    :anchor="props.anchor"
    :keep-mounted="props.keepMounted"
    :hidden-until-found="props.hiddenUntilFound"
    :container="props.container"
    :class="
      cn(
        usesViewport
          ? 'w-max max-w-[calc(100vw-2rem)] p-2 motion-safe:data-[motion^=from-]:animate-in motion-safe:data-[motion^=from-]:fade-in motion-safe:data-[motion^=to-]:animate-out motion-safe:data-[motion^=to-]:fade-out motion-safe:data-[motion=from-end]:slide-in-from-right-52 motion-safe:data-[motion=from-start]:slide-in-from-left-52 motion-safe:data-[motion=to-end]:slide-out-to-right-52 motion-safe:data-[motion=to-start]:slide-out-to-left-52 data-[motion^=to-]:absolute data-[motion^=to-]:top-0 data-[motion^=to-]:left-0 [&[hidden]]:hidden'
          : 'z-50 origin-(--transform-origin) overflow-hidden rounded-md border bg-popover p-2 text-popover-foreground shadow outline-hidden motion-safe:data-open:animate-in motion-safe:data-open:fade-in-0 motion-safe:data-open:zoom-in-95 motion-safe:data-closed:animate-out motion-safe:data-closed:fade-out-0 motion-safe:data-closed:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 [&[hidden]]:hidden',
        '**:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </NavigationMenuContentPrimitive>
</template>

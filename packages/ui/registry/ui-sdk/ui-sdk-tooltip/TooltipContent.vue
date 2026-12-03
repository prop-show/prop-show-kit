<script setup lang="ts">
import type { Anchor, Side } from "@ui-sdk/core";
import {
  TooltipArrow as TooltipArrowPrimitive,
  TooltipContent as TooltipContentPrimitive,
} from "@ui-sdk/vue/tooltip";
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
    showArrow?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    sideOffset: 6,
    showArrow: true,
  },
);
</script>

<template>
  <TooltipContentPrimitive
    data-slot="tooltip-content"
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
        'z-50 w-fit origin-(--transform-origin) rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background motion-safe:data-open:animate-in motion-safe:data-open:fade-in-0 motion-safe:data-open:zoom-in-95 motion-safe:data-closed:animate-out motion-safe:data-closed:fade-out-0 motion-safe:data-closed:zoom-out-95 data-instant:animate-none data-instant:duration-0 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part" />
      <TooltipArrowPrimitive
        v-if="props.showArrow"
        data-slot="tooltip-arrow"
        class="pointer-events-none z-50 size-2.5 rotate-45 rounded-[2px] bg-foreground data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1"
      />
    </template>
  </TooltipContentPrimitive>
</template>

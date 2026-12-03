<script setup lang="ts">
import {
  ScrollArea as ScrollAreaPrimitive,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaViewport,
  type ScrollAreaController,
  type ScrollAreaType,
} from "@ui-sdk/vue/scroll-area";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import ScrollBar from "./ScrollBar.vue";

const props = withDefaults(
  defineProps<{
    type?: ScrollAreaType;
    scrollHideDelay?: number;
    stickToEnd?: boolean;
    controller?: ScrollAreaController;
    class?: HTMLAttributes["class"];
  }>(),
  {
    type: undefined,
    scrollHideDelay: undefined,
    stickToEnd: undefined,
    controller: undefined,
  },
);
</script>

<template>
  <ScrollAreaPrimitive
    data-slot="scroll-area"
    :type="props.type"
    :scroll-hide-delay="props.scrollHideDelay"
    :stick-to-end="props.stickToEnd"
    :controller="props.controller"
    :class="cn('relative', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <ScrollAreaViewport
      data-slot="scroll-area-viewport"
      class="focus-visible:ring-ring/50 size-full rounded-[inherit] motion-safe:transition-[color,box-shadow] outline-none focus-visible:ring-3 focus-visible:outline-1"
    >
      <ScrollAreaContent data-slot="scroll-area-content">
        <slot />
      </ScrollAreaContent>
    </ScrollAreaViewport>
    <slot name="scrollbar">
      <ScrollBar />
    </slot>
    <ScrollAreaCorner data-slot="scroll-area-corner" />
  </ScrollAreaPrimitive>
</template>

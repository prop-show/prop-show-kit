<script setup lang="ts">
import { ScrollAreaScrollbar, ScrollAreaThumb } from "@ui-sdk/vue/scroll-area";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    orientation?: "vertical" | "horizontal";
    class?: HTMLAttributes["class"];
  }>(),
  {
    orientation: "vertical",
  },
);
</script>

<template>
  <ScrollAreaScrollbar
    data-slot="scroll-area-scrollbar"
    :orientation="props.orientation"
    :class="
      cn(
        'flex touch-none p-px opacity-0 select-none motion-safe:transition-opacity data-visible:opacity-100',
        props.orientation === 'vertical' && 'w-2.5 border-l border-l-transparent',
        props.orientation === 'horizontal' && 'h-2.5 flex-col border-t border-t-transparent',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <ScrollAreaThumb
      data-slot="scroll-area-thumb"
      class="bg-border data-dragging:bg-muted-foreground/60 relative rounded-full motion-safe:transition-colors data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
    />
  </ScrollAreaScrollbar>
</template>

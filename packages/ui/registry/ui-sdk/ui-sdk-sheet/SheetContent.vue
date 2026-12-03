<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import {
  DialogClose as DialogClosePrimitive,
  DialogContent as DialogContentPrimitive,
  type DialogFinalFocus,
  type DialogInitialFocus,
} from "@ui-sdk/vue/dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import SheetOverlay from "./SheetOverlay.vue";

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<{
    side?: "top" | "right" | "bottom" | "left";
    initialFocus?: DialogInitialFocus;
    finalFocus?: DialogFinalFocus;
    keepMounted?: boolean;
    inline?: boolean;
    container?: Element | DocumentFragment | null;
    showCloseButton?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    side: "right",
    keepMounted: undefined,
    inline: undefined,
    showCloseButton: true,
  },
);
</script>

<template>
  <SheetOverlay />
  <DialogContentPrimitive
    v-bind="$attrs"
    data-slot="sheet-content"
    :data-side="props.side"
    :initial-focus="props.initialFocus"
    :final-focus="props.finalFocus"
    :keep-mounted="props.keepMounted"
    :inline="props.inline"
    :container="props.container"
    :class="
      cn(
        'fixed z-50 flex flex-col gap-4 bg-background shadow-lg outline-none motion-safe:ease-in-out motion-safe:data-open:animate-in motion-safe:data-open:duration-500 motion-safe:data-closed:animate-out motion-safe:data-closed:duration-300 motion-safe:data-closed:fill-mode-forwards [&[hidden]]:hidden',
        props.side === 'right' &&
          'inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm motion-safe:data-open:slide-in-from-right motion-safe:data-closed:slide-out-to-right',
        props.side === 'left' &&
          'inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm motion-safe:data-open:slide-in-from-left motion-safe:data-closed:slide-out-to-left',
        props.side === 'top' &&
          'inset-x-0 top-0 h-auto w-full border-b motion-safe:data-open:slide-in-from-top motion-safe:data-closed:slide-out-to-top',
        props.side === 'bottom' &&
          'inset-x-0 bottom-0 h-auto w-full border-t motion-safe:data-open:slide-in-from-bottom motion-safe:data-closed:slide-out-to-bottom',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part" />
      <DialogClosePrimitive
        v-if="props.showCloseButton"
        data-slot="sheet-close"
        class="absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-open:bg-secondary [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
      >
        <XIcon aria-hidden="true" />
        <span class="sr-only">Close</span>
      </DialogClosePrimitive>
    </template>
  </DialogContentPrimitive>
</template>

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
import DialogOverlay from "./DialogOverlay.vue";

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<{
    initialFocus?: DialogInitialFocus;
    finalFocus?: DialogFinalFocus;
    keepMounted?: boolean;
    inline?: boolean;
    container?: Element | DocumentFragment | null;
    showCloseButton?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    keepMounted: undefined,
    inline: undefined,
    showCloseButton: true,
  },
);
</script>

<template>
  <DialogOverlay />
  <DialogContentPrimitive
    v-bind="$attrs"
    data-slot="dialog-content"
    :initial-focus="props.initialFocus"
    :final-focus="props.finalFocus"
    :keep-mounted="props.keepMounted"
    :inline="props.inline"
    :container="props.container"
    :class="
      cn(
        'fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border bg-background p-6 shadow-lg outline-none sm:max-w-lg motion-safe:transition-[opacity,scale] motion-safe:duration-200 motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:opacity-0 motion-safe:data-ending-style:scale-95 motion-safe:data-ending-style:opacity-0 [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part" />
      <DialogClosePrimitive
        v-if="props.showCloseButton"
        data-slot="dialog-close"
        class="absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-open:bg-accent data-open:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
      >
        <XIcon aria-hidden="true" />
        <span class="sr-only">Close</span>
      </DialogClosePrimitive>
    </template>
  </DialogContentPrimitive>
</template>

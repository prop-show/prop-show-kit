<script setup lang="ts">
import { AlertDialogContent as AlertDialogContentPrimitive } from "@ui-sdk/vue/alert-dialog";
import type { DialogFinalFocus, DialogInitialFocus } from "@ui-sdk/vue/dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import AlertDialogOverlay from "./AlertDialogOverlay.vue";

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
    class?: HTMLAttributes["class"];
  }>(),
  {
    keepMounted: undefined,
    inline: undefined,
  },
);
</script>

<template>
  <AlertDialogOverlay />
  <AlertDialogContentPrimitive
    v-bind="$attrs"
    data-slot="alert-dialog-content"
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
    <template #default="part"><slot v-bind="part" /></template>
  </AlertDialogContentPrimitive>
</template>

<script setup lang="ts">
import { Toast as ToastPrimitive } from "@ui-sdk/vue/toast";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ToastPrimitive
    data-slot="toast"
    :class="
      cn(
        'group absolute inset-x-0 z-[calc(100-var(--toast-index,0))] flex w-full items-center gap-3 rounded-xl border bg-popover p-4 text-sm text-popover-foreground shadow-lg outline-none select-none focus-visible:ring-2 focus-visible:ring-ring',
        '[[data-slot=toast-region][data-side=bottom]_&]:bottom-0 [[data-slot=toast-region][data-side=bottom]_&]:origin-bottom [[data-slot=toast-region][data-side=bottom]_&]:[transform:translate3d(var(--toast-swipe-x,0px),calc(var(--toast-swipe-y,0px)-var(--toast-index,0)*var(--toast-peek,14px)),0)_scale(calc(1-var(--toast-index,0)*0.05))]',
        '[[data-slot=toast-region][data-side=bottom]_&]:data-expanded:[transform:translate3d(var(--toast-swipe-x,0px),calc(var(--toast-swipe-y,0px)-var(--toast-offset,0px)-var(--toast-index,0)*var(--toast-gap,12px)),0)_scale(1)]',
        '[[data-slot=toast-region][data-side=top]_&]:top-0 [[data-slot=toast-region][data-side=top]_&]:origin-top [[data-slot=toast-region][data-side=top]_&]:[transform:translate3d(var(--toast-swipe-x,0px),calc(var(--toast-swipe-y,0px)+var(--toast-index,0)*var(--toast-peek,14px)),0)_scale(calc(1-var(--toast-index,0)*0.05))]',
        '[[data-slot=toast-region][data-side=top]_&]:data-expanded:[transform:translate3d(var(--toast-swipe-x,0px),calc(var(--toast-swipe-y,0px)+var(--toast-offset,0px)+var(--toast-index,0)*var(--toast-gap,12px)),0)_scale(1)]',
        'not-data-front:not-data-expanded:h-(--toast-front-height) not-data-front:not-data-expanded:overflow-hidden not-data-front:not-data-expanded:[&>*]:opacity-0 [&>*]:transition-opacity [&>*]:duration-200',
        'motion-safe:transition-[transform,opacity,height] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] data-swiping:transition-none',
        'motion-safe:data-starting-style:opacity-0 motion-safe:[[data-slot=toast-region][data-side=bottom]_&]:data-starting-style:[transform:translate3d(0,100%,0)] motion-safe:[[data-slot=toast-region][data-side=top]_&]:data-starting-style:[transform:translate3d(0,-100%,0)]',
        'motion-safe:data-ending-style:opacity-0',
        'data-[type=error]:border-destructive/40 data-[type=info]:border-blue-500/30 data-[type=success]:border-emerald-500/30 data-[type=warning]:border-amber-500/30',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </ToastPrimitive>
</template>

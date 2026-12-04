<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import type { ToastActionDetails } from "@ui-sdk/vue/toast";
import { ToastClose as ToastClosePrimitive } from "@ui-sdk/vue/toast";
import { useSlots, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  action?: (event: Event | undefined, details: ToastActionDetails) => unknown;
  onAction?: (event: Event | undefined, details: ToastActionDetails) => unknown;
  class?: HTMLAttributes["class"];
}>();

const slots = useSlots();
</script>

<template>
  <ToastClosePrimitive
    data-slot="toast-close"
    :action="props.action"
    :on-action="props.onAction"
    :class="
      cn(
        'inline-flex shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring data-pending:opacity-60',
        slots.default ? 'h-7 px-2 text-xs font-medium' : 'size-6',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <XIcon aria-hidden="true" class="size-3.5" />
        <span class="sr-only">Close</span>
      </slot>
    </template>
  </ToastClosePrimitive>
</template>

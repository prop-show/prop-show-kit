<script setup lang="ts">
import type { ToastActionDetails } from "@ui-sdk/vue/toast";
import { ToastAction as ToastActionPrimitive } from "@ui-sdk/vue/toast";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    onAction?: (event: Event | undefined, details: ToastActionDetails) => unknown;
    dismiss?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    dismiss: undefined,
  },
);
</script>

<template>
  <ToastActionPrimitive
    data-slot="toast-action"
    :on-action="props.onAction"
    :dismiss="props.dismiss"
    :class="
      cn(
        'inline-flex h-7 shrink-0 items-center justify-center rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground no-underline transition-colors outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring data-pending:opacity-60',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default" #default="part"><slot v-bind="part" /></template>
  </ToastActionPrimitive>
</template>

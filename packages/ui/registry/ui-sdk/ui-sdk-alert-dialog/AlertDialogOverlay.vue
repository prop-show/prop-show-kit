<script setup lang="ts">
import { AlertDialogBackdrop as AlertDialogBackdropPrimitive } from "@ui-sdk/vue/alert-dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <AlertDialogBackdropPrimitive
    data-slot="alert-dialog-overlay"
    :class="
      cn(
        'fixed inset-0 z-50 bg-black/50 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:data-starting-style:opacity-0 motion-safe:data-ending-style:opacity-0 [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <slot />
  </AlertDialogBackdropPrimitive>
</template>

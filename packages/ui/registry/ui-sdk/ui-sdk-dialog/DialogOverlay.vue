<script setup lang="ts">
import { DialogBackdrop as DialogBackdropPrimitive } from "@ui-sdk/vue/dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <DialogBackdropPrimitive
    data-slot="dialog-overlay"
    :class="
      cn(
        'fixed inset-0 z-50 bg-black/50 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:data-starting-style:opacity-0 motion-safe:data-ending-style:opacity-0 [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <slot />
  </DialogBackdropPrimitive>
</template>

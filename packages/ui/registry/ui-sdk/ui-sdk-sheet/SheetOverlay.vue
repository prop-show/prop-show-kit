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
    data-slot="sheet-overlay"
    :class="
      cn(
        'fixed inset-0 z-50 bg-black/50 motion-safe:data-open:animate-in motion-safe:data-open:fade-in-0 motion-safe:data-open:duration-300 motion-safe:data-closed:animate-out motion-safe:data-closed:fade-out-0 motion-safe:data-closed:duration-300 motion-safe:data-closed:fill-mode-forwards [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <slot />
  </DialogBackdropPrimitive>
</template>

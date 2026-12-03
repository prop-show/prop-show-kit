<script setup lang="ts">
import { DrawerBackdrop as DrawerBackdropPrimitive } from "@ui-sdk/vue/drawer";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <DrawerBackdropPrimitive
    data-slot="drawer-overlay"
    :class="cn('fixed inset-0 z-50 bg-black/50 data-hidden:hidden [&[hidden]]:hidden', props.class)"
  >
    <slot />
  </DrawerBackdropPrimitive>
</template>

<script setup lang="ts">
import { DrawerTitle as DrawerTitlePrimitive } from "@ui-sdk/vue/drawer";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <DrawerTitlePrimitive
    data-slot="drawer-title"
    :class="cn('font-semibold text-foreground', props.class)"
  >
    <slot />
  </DrawerTitlePrimitive>
</template>

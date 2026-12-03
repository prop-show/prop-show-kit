<script setup lang="ts">
import { DrawerDescription as DrawerDescriptionPrimitive } from "@ui-sdk/vue/drawer";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <DrawerDescriptionPrimitive
    data-slot="drawer-description"
    :class="cn('text-sm text-muted-foreground', props.class)"
  >
    <slot />
  </DrawerDescriptionPrimitive>
</template>

<script setup lang="ts">
import { NavigationMenuIndicator as NavigationMenuIndicatorPrimitive } from "@ui-sdk/vue/navigation-menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <NavigationMenuIndicatorPrimitive
    data-slot="navigation-menu-indicator"
    :class="
      cn(
        'pointer-events-none absolute top-full left-(--active-item-left) z-[1] flex h-1.5 w-(--active-item-width) items-end justify-center overflow-hidden opacity-0 transition-all duration-200 data-visible:opacity-100',
        props.class,
      )
    "
  >
    <div class="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
  </NavigationMenuIndicatorPrimitive>
</template>

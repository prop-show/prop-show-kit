<script setup lang="ts">
import { NavigationMenuList as NavigationMenuListPrimitive } from "@ui-sdk/vue/navigation-menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <NavigationMenuListPrimitive
    data-slot="navigation-menu-list"
    :class="
      cn(
        'group flex flex-1 list-none items-center justify-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </NavigationMenuListPrimitive>
</template>

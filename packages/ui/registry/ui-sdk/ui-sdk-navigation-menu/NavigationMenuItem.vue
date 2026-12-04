<script setup lang="ts">
import { NavigationMenuItem as NavigationMenuItemPrimitive } from "@ui-sdk/vue/navigation-menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  value?: string;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <NavigationMenuItemPrimitive
    data-slot="navigation-menu-item"
    :value="props.value"
    :class="cn('relative', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </NavigationMenuItemPrimitive>
</template>

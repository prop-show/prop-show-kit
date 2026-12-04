<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue";
import { NavigationMenuTrigger as NavigationMenuTriggerPrimitive } from "@ui-sdk/vue/navigation-menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { navigationMenuTriggerStyle } from "./index";

const props = withDefaults(
  defineProps<{
    value?: string;
    disabled?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    disabled: undefined,
  },
);
</script>

<template>
  <NavigationMenuTriggerPrimitive
    data-slot="navigation-menu-trigger"
    :value="props.value"
    :disabled="props.disabled"
    :class="cn(navigationMenuTriggerStyle(), 'group/navigation-menu-trigger', props.class)"
  >
    <slot />
    <ChevronDownIcon
      aria-hidden="true"
      class="relative top-[1px] ml-1 size-3 transition duration-300 group-data-open/navigation-menu-trigger:rotate-180"
    />
  </NavigationMenuTriggerPrimitive>
</template>

<script setup lang="ts">
import { ChevronRightIcon } from "@lucide/vue";
import { MenuSubTrigger as MenuSubTriggerPrimitive } from "@ui-sdk/vue/menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    disabled?: boolean;
    inset?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
    inset: false,
  },
);
</script>

<template>
  <MenuSubTriggerPrimitive
    data-slot="dropdown-menu-sub-trigger"
    :data-inset="props.inset ? '' : undefined"
    :disabled="props.disabled"
    :class="
      cn(
        'flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 [&_svg:not([class*=text-])]:text-muted-foreground',
        props.class,
      )
    "
  >
    <slot />
    <ChevronRightIcon aria-hidden="true" class="ml-auto size-4" />
  </MenuSubTriggerPrimitive>
</template>

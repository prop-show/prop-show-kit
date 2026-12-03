<script setup lang="ts">
import { CircleIcon } from "@lucide/vue";
import { MenuItemIndicator, MenuRadioItem as MenuRadioItemPrimitive } from "@ui-sdk/vue/menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value: string;
    label?: string;
    disabled?: boolean;
    closeOnSelect?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    label: undefined,
    disabled: undefined,
    closeOnSelect: undefined,
  },
);
</script>

<template>
  <MenuRadioItemPrimitive
    data-slot="dropdown-menu-radio-item"
    :value="props.value"
    :label="props.label"
    :disabled="props.disabled"
    :close-on-select="props.closeOnSelect"
    :class="
      cn(
        'relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
        props.class,
      )
    "
  >
    <span class="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
      <MenuItemIndicator>
        <slot name="indicator-icon">
          <CircleIcon aria-hidden="true" class="size-2 fill-current" />
        </slot>
      </MenuItemIndicator>
    </span>
    <slot />
  </MenuRadioItemPrimitive>
</template>

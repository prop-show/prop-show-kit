<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { ComboboxClear as ComboboxClearPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    keepMounted?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    keepMounted: undefined,
  },
);
</script>

<template>
  <ComboboxClearPrimitive
    data-slot="combobox-clear"
    :keep-mounted="props.keepMounted"
    :class="
      cn(
        'inline-flex size-6 items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-3.5',
        '[[data-slot=combobox-anchor]_&]:absolute [[data-slot=combobox-anchor]_&]:end-1.5 [[data-slot=combobox-anchor]_&]:top-1/2 [[data-slot=combobox-anchor]_&]:-translate-y-1/2 [[data-slot=combobox-anchor]:has([data-slot=combobox-trigger])_&]:end-7',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <XIcon aria-hidden="true" class="size-3.5" />
        <span class="sr-only">Clear</span>
      </slot>
    </template>
  </ComboboxClearPrimitive>
</template>

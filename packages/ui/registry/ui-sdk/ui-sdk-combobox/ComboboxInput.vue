<script setup lang="ts">
import { ComboboxInput as ComboboxInputPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxInputPrimitive
    data-slot="combobox-input"
    :class="
      cn(
        'h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs outline-none motion-safe:transition-[color,box-shadow] selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30',
        'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40',
        '[[data-slot=combobox-chips]_&]:h-6 [[data-slot=combobox-chips]_&]:min-w-16 [[data-slot=combobox-chips]_&]:flex-1 [[data-slot=combobox-chips]_&]:border-0 [[data-slot=combobox-chips]_&]:bg-transparent [[data-slot=combobox-chips]_&]:px-1 [[data-slot=combobox-chips]_&]:py-0 [[data-slot=combobox-chips]_&]:shadow-none [[data-slot=combobox-chips]_&]:focus-visible:ring-0 [[data-slot=combobox-chips]_&]:dark:bg-transparent',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
  </ComboboxInputPrimitive>
</template>

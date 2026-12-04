<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue";
import { ComboboxTrigger as ComboboxTriggerPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxTriggerPrimitive
    data-slot="combobox-trigger"
    :class="
      cn(
        'inline-flex items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-open:[&_svg]:rotate-180 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg:not([class*=size-])]:size-4',
        '[[data-slot=combobox-anchor]_&]:absolute [[data-slot=combobox-anchor]_&]:inset-y-0 [[data-slot=combobox-anchor]_&]:end-0 [[data-slot=combobox-anchor]_&]:w-8 [[data-slot=combobox-anchor]_&]:rounded-s-none [[data-slot=combobox-anchor]_&]:rounded-e-md',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <ChevronDownIcon aria-hidden="true" class="size-4 opacity-50" />
        <span class="sr-only">Toggle options</span>
      </slot>
    </template>
  </ComboboxTriggerPrimitive>
</template>

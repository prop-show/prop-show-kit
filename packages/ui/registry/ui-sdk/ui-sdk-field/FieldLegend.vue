<script setup lang="ts">
import { FieldLegend as FieldLegendPrimitive } from "@ui-sdk/vue/field";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    variant?: "legend" | "label";
    class?: HTMLAttributes["class"];
  }>(),
  {
    variant: "legend",
  },
);
</script>

<template>
  <FieldLegendPrimitive
    data-slot="field-legend"
    :data-variant="props.variant"
    :class="
      cn(
        'mb-3 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </FieldLegendPrimitive>
</template>

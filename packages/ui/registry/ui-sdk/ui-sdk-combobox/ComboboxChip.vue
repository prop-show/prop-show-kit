<script setup lang="ts">
import { ComboboxChip as ComboboxChipPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  value: unknown;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxChipPrimitive
    data-slot="combobox-chip"
    :value="props.value"
    :class="
      cn(
        'inline-flex h-6 items-center gap-1 rounded-sm bg-secondary px-2 text-xs font-medium text-secondary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring data-disabled:pointer-events-none data-disabled:opacity-50 [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">{{ part.state.label }}</slot>
    </template>
  </ComboboxChipPrimitive>
</template>

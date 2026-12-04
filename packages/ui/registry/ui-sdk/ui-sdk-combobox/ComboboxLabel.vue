<script setup lang="ts">
import { ComboboxLabel as ComboboxLabelPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxLabelPrimitive
    data-slot="combobox-label"
    :class="
      cn(
        'text-sm leading-none font-medium select-none data-disabled:pointer-events-none data-disabled:opacity-50',
        props.class,
      )
    "
  >
    <slot />
  </ComboboxLabelPrimitive>
</template>

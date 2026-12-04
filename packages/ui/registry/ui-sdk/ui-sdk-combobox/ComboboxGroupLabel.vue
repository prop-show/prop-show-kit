<script setup lang="ts">
import { ComboboxGroupLabel as ComboboxGroupLabelPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxGroupLabelPrimitive
    data-slot="combobox-group-label"
    :class="cn('px-2 py-1.5 text-xs font-medium text-muted-foreground', props.class)"
  >
    <slot />
  </ComboboxGroupLabelPrimitive>
</template>

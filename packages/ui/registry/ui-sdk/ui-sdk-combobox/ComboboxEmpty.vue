<script setup lang="ts">
import { ComboboxEmpty as ComboboxEmptyPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxEmptyPrimitive
    data-slot="combobox-empty"
    :class="
      cn('hidden py-6 text-center text-sm text-muted-foreground data-empty:block', props.class)
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </ComboboxEmptyPrimitive>
</template>

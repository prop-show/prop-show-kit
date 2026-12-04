<script setup lang="ts">
import { ComboboxList as ComboboxListPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxListPrimitive
    data-slot="combobox-list"
    :class="cn('max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </ComboboxListPrimitive>
</template>

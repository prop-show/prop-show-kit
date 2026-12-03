<script setup lang="ts">
import { NumberInputGroup } from "@ui-sdk/vue/number-input";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <NumberInputGroup
    data-slot="number-field-content"
    :class="
      cn(
        'relative [&>[data-slot=number-field-input]]:has-[[data-slot=number-field-decrement]]:pl-9 [&>[data-slot=number-field-input]]:has-[[data-slot=number-field-increment]]:pr-9',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </NumberInputGroup>
</template>

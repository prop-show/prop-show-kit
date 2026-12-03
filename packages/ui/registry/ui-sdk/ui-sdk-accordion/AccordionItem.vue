<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  AccordionItem as AccordionItemPrimitive,
  type AccordionValueChangeReason,
} from "@ui-sdk/vue/accordion";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value: string;
    disabled?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
  },
);

const emit = defineEmits<{
  openChange: [open: boolean, details: ChangeDetails<AccordionValueChangeReason>];
  openChangeComplete: [open: boolean];
}>();
</script>

<template>
  <AccordionItemPrimitive
    data-slot="accordion-item"
    :value="props.value"
    :disabled="props.disabled"
    :class="cn('border-b last:border-b-0', props.class)"
    @open-change="(open, details) => emit('openChange', open, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </AccordionItemPrimitive>
</template>

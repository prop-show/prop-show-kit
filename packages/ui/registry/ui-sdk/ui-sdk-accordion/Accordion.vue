<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  Accordion as AccordionPrimitive,
  type AccordionController,
  type AccordionValueChangeReason,
} from "@ui-sdk/vue/accordion";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value?: string[];
    modelValue?: string[];
    defaultValue?: string[];
    multiple?: boolean;
    collapsible?: boolean;
    disabled?: boolean;
    keepMounted?: boolean;
    hiddenUntilFound?: boolean;
    controller?: AccordionController<string>;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
    multiple: undefined,
    collapsible: undefined,
    disabled: undefined,
    keepMounted: undefined,
    hiddenUntilFound: undefined,
    controller: undefined,
  },
);

const emit = defineEmits<{
  "update:value": [value: string[]];
  "update:modelValue": [value: string[]];
  valueChange: [value: string[], details: ChangeDetails<AccordionValueChangeReason>];
}>();
</script>

<template>
  <AccordionPrimitive
    data-slot="accordion"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :multiple="props.multiple"
    :collapsible="props.collapsible"
    :disabled="props.disabled"
    :keep-mounted="props.keepMounted"
    :hidden-until-found="props.hiddenUntilFound"
    :controller="props.controller"
    :class="cn(props.class)"
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </AccordionPrimitive>
</template>

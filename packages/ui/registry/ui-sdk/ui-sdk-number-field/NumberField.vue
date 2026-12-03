<script setup lang="ts">
import type { ChangeDetails, CommitDetails } from "@ui-sdk/core";
import {
  NumberInput as NumberInputPrimitive,
  type NumberInputController,
  type NumberInputValueChangeReason,
} from "@ui-sdk/vue/number-input";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value?: number | null;
    modelValue?: number | null;
    defaultValue?: number | null;
    min?: number;
    max?: number;
    step?: number;
    largeStep?: number;
    smallStep?: number;
    format?: Intl.NumberFormatOptions;
    locale?: string;
    wheel?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    name?: string;
    form?: string;
    controller?: NumberInputController;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
    min: undefined,
    max: undefined,
    step: undefined,
    largeStep: undefined,
    smallStep: undefined,
    format: undefined,
    locale: undefined,
    wheel: undefined,
    disabled: undefined,
    readOnly: undefined,
    required: undefined,
    name: undefined,
    form: undefined,
    controller: undefined,
  },
);

const emit = defineEmits<{
  "update:value": [value: number | null];
  "update:modelValue": [value: number | null];
  valueChange: [value: number | null, details: ChangeDetails<NumberInputValueChangeReason>];
  valueCommit: [value: number | null, details: CommitDetails<NumberInputValueChangeReason>];
}>();
</script>

<template>
  <NumberInputPrimitive
    data-slot="number-field"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :min="props.min"
    :max="props.max"
    :step="props.step"
    :large-step="props.largeStep"
    :small-step="props.smallStep"
    :format="props.format"
    :locale="props.locale"
    :wheel="props.wheel"
    :disabled="props.disabled"
    :read-only="props.readOnly"
    :required="props.required"
    :name="props.name"
    :form="props.form"
    :controller="props.controller"
    :class="cn('grid gap-1.5', props.class)"
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
    @value-commit="(value, details) => emit('valueCommit', value, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </NumberInputPrimitive>
</template>

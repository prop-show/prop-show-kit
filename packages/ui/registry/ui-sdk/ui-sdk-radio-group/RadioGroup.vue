<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  RadioGroup as RadioGroupPrimitive,
  type RadioGroupValueChangeReason,
} from "@ui-sdk/vue/radio";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value?: string | null;
    modelValue?: string | null;
    defaultValue?: string | null;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    name?: string;
    form?: string;
    loop?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
    disabled: undefined,
    readOnly: undefined,
    required: undefined,
    loop: undefined,
  },
);

const emit = defineEmits<{
  "update:value": [value: string | null];
  "update:modelValue": [value: string | null];
  valueChange: [value: string | null, details: ChangeDetails<RadioGroupValueChangeReason>];
}>();
</script>

<template>
  <RadioGroupPrimitive
    data-slot="radio-group"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :disabled="props.disabled"
    :read-only="props.readOnly"
    :required="props.required"
    :name="props.name"
    :form="props.form"
    :loop="props.loop"
    :class="cn('grid gap-3', props.class)"
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </RadioGroupPrimitive>
</template>

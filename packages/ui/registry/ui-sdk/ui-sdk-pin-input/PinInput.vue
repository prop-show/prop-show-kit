<script setup lang="ts">
import type { ChangeDetails, CommitDetails } from "@ui-sdk/core";
import {
  OTPInput as OTPInputPrimitive,
  type OTPInputController,
  type OTPInputOptions,
  type OTPInputPattern,
  type OTPInputValueChangeReason,
} from "@ui-sdk/vue/otp-input";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value?: string;
    modelValue?: string;
    defaultValue?: string;
    maxLength?: number;
    pattern?: OTPInputPattern;
    inputMode?: OTPInputOptions["inputMode"];
    textAlign?: OTPInputOptions["textAlign"];
    autoComplete?: string;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    name?: string;
    form?: string;
    controller?: OTPInputController;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
    maxLength: undefined,
    pattern: undefined,
    inputMode: undefined,
    textAlign: undefined,
    autoComplete: undefined,
    disabled: undefined,
    readOnly: undefined,
    required: undefined,
    name: undefined,
    form: undefined,
    controller: undefined,
  },
);

const emit = defineEmits<{
  "update:value": [value: string];
  "update:modelValue": [value: string];
  valueChange: [value: string, details: ChangeDetails<OTPInputValueChangeReason>];
  valueCommit: [value: string, details: CommitDetails<OTPInputValueChangeReason>];
}>();
</script>

<template>
  <OTPInputPrimitive
    data-slot="pin-input"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :max-length="props.maxLength"
    :pattern="props.pattern"
    :input-mode="props.inputMode"
    :text-align="props.textAlign"
    :auto-complete="props.autoComplete"
    :disabled="props.disabled"
    :read-only="props.readOnly"
    :required="props.required"
    :name="props.name"
    :form="props.form"
    :controller="props.controller"
    :class="
      cn(
        'group/pin-input flex w-fit items-center gap-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_input]:selection:bg-transparent [&_input]:selection:text-transparent [&_input::selection]:[-webkit-text-fill-color:transparent]',
        props.class,
      )
    "
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
    @value-commit="(value, details) => emit('valueCommit', value, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="slotProps"><slot v-bind="slotProps" /></template>
  </OTPInputPrimitive>
</template>

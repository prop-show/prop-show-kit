<script setup lang="ts">
import type { ChangeDetails, DismissAttemptDetails } from "@ui-sdk/core";
import type { DateMatchers, ISOMonth } from "@ui-sdk/core/calendar";
import {
  DatePicker as DatePickerPrimitive,
  type DatePickerController,
  type DatePickerDismissReason,
  type DatePickerMode,
  type DatePickerMonthChangeReason,
  type DatePickerOpenChangeReason,
  type DatePickerValue,
  type DatePickerValueChangeReason,
} from "@ui-sdk/vue/date-picker";
import { provide, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import DatePickerContent from "./DatePickerContent.vue";
import DatePickerInput from "./DatePickerInput.vue";
import DatePickerTrigger from "./DatePickerTrigger.vue";

const props = withDefaults(
  defineProps<{
    mode?: DatePickerMode;
    value?: DatePickerValue;
    modelValue?: DatePickerValue;
    defaultValue?: DatePickerValue;
    month?: ISOMonth;
    defaultMonth?: ISOMonth;
    open?: boolean;
    defaultOpen?: boolean;
    closeOnSelect?: boolean;
    presentation?: "auto" | "popover" | "sheet";
    dismissible?: boolean;
    min?: string;
    max?: string;
    unavailable?: DateMatchers;
    disabled?: boolean;
    readOnly?: boolean;
    months?: number;
    pageBy?: "month" | "page";
    locale?: string;
    weekStartsOn?: number;
    weekdayFormat?: "narrow" | "short" | "long";
    monthFormat?: "narrow" | "short" | "long";
    fixedWeeks?: boolean;
    showOutsideDays?: boolean;
    today?: string;
    timeZone?: string;
    minDays?: number;
    maxDays?: number;
    allowUnavailable?: boolean;
    name?: string;
    startName?: string;
    endName?: string;
    form?: string;
    required?: boolean;
    container?: Element | DocumentFragment | null;
    controller?: DatePickerController;
    debug?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
    open: undefined,
    defaultOpen: undefined,
    closeOnSelect: undefined,
    dismissible: undefined,
    disabled: undefined,
    readOnly: undefined,
    fixedWeeks: undefined,
    showOutsideDays: true,
    allowUnavailable: undefined,
    required: undefined,
    debug: undefined,
  },
);

const emit = defineEmits<{
  "update:value": [value: DatePickerValue];
  "update:modelValue": [value: DatePickerValue];
  valueChange: [value: DatePickerValue, details: ChangeDetails<DatePickerValueChangeReason>];
  "update:month": [month: ISOMonth];
  monthChange: [month: ISOMonth, details: ChangeDetails<DatePickerMonthChangeReason>];
  "update:open": [open: boolean];
  openChange: [open: boolean, details: ChangeDetails<DatePickerOpenChangeReason>];
  openChangeComplete: [open: boolean];
  dismissAttempt: [details: DismissAttemptDetails<DatePickerDismissReason>];
}>();

provide("ui-sdk-date-picker-months", () => Math.max(1, Math.floor(props.months ?? 1) || 1));
</script>

<template>
  <DatePickerPrimitive
    data-slot="date-picker"
    :mode="props.mode"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :month="props.month"
    :default-month="props.defaultMonth"
    :open="props.open"
    :default-open="props.defaultOpen"
    :close-on-select="props.closeOnSelect"
    :presentation="props.presentation"
    :dismissible="props.dismissible"
    :min="props.min"
    :max="props.max"
    :unavailable="props.unavailable"
    :disabled="props.disabled"
    :read-only="props.readOnly"
    :months="props.months"
    :page-by="props.pageBy"
    :locale="props.locale"
    :week-starts-on="props.weekStartsOn"
    :weekday-format="props.weekdayFormat"
    :month-format="props.monthFormat"
    :fixed-weeks="props.fixedWeeks"
    :show-outside-days="props.showOutsideDays"
    :today="props.today"
    :time-zone="props.timeZone"
    :min-days="props.minDays"
    :max-days="props.maxDays"
    :allow-unavailable="props.allowUnavailable"
    :name="props.name"
    :start-name="props.startName"
    :end-name="props.endName"
    :form="props.form"
    :required="props.required"
    :container="props.container"
    :controller="props.controller"
    :debug="props.debug"
    :class="cn('inline-flex flex-wrap items-center gap-1.5', props.class)"
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
    @update:month="emit('update:month', $event)"
    @month-change="(month, details) => emit('monthChange', month, details)"
    @update:open="emit('update:open', $event)"
    @open-change="(open, details) => emit('openChange', open, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
    @dismiss-attempt="emit('dismissAttempt', $event)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <DatePickerInput />
        <span v-if="part.state.mode === 'range'" class="text-sm text-muted-foreground">–</span>
        <DatePickerInput v-if="part.state.mode === 'range'" end />
        <DatePickerTrigger />
        <DatePickerContent />
      </slot>
    </template>
  </DatePickerPrimitive>
</template>

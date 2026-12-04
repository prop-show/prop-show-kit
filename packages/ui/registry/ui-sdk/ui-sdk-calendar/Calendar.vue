<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import type { ISODate } from "@ui-sdk/core/date";
import {
  Calendar as CalendarPrimitive,
  type CalendarAnchorChangeReason,
  type CalendarController,
  type CalendarFocusedChangeReason,
  type CalendarMode,
  type CalendarMonthChangeReason,
  type CalendarValue,
  type CalendarValueChangeReason,
  type DateMatchers,
  type ISOMonth,
} from "@ui-sdk/vue/calendar";
import { computed, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import CalendarGrid from "./CalendarGrid.vue";
import CalendarHeader from "./CalendarHeader.vue";
import CalendarHeading from "./CalendarHeading.vue";
import CalendarMonthSelect from "./CalendarMonthSelect.vue";
import CalendarNext from "./CalendarNext.vue";
import CalendarPrevious from "./CalendarPrevious.vue";
import CalendarYearSelect from "./CalendarYearSelect.vue";

const props = withDefaults(
  defineProps<{
    mode?: CalendarMode;
    value?: CalendarValue;
    modelValue?: CalendarValue;
    defaultValue?: CalendarValue;
    month?: ISOMonth;
    defaultMonth?: ISOMonth;
    min?: string;
    max?: string;
    unavailable?: DateMatchers;
    disabled?: boolean;
    readOnly?: boolean;
    deselectable?: boolean;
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
    controller?: CalendarController;
    debug?: boolean;
    captionLayout?: "label" | "dropdown";
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
    disabled: undefined,
    readOnly: undefined,
    deselectable: undefined,
    fixedWeeks: undefined,
    showOutsideDays: true,
    allowUnavailable: undefined,
    debug: undefined,
    captionLayout: "label",
  },
);

const emit = defineEmits<{
  "update:value": [value: CalendarValue];
  "update:modelValue": [value: CalendarValue];
  valueChange: [value: CalendarValue, details: ChangeDetails<CalendarValueChangeReason>];
  "update:month": [month: ISOMonth];
  monthChange: [month: ISOMonth, details: ChangeDetails<CalendarMonthChangeReason>];
  focusedChange: [date: ISODate, details: ChangeDetails<CalendarFocusedChangeReason>];
  anchorChange: [anchor: ISODate | null, details: ChangeDetails<CalendarAnchorChangeReason>];
}>();

const monthCount = computed(() => Math.max(1, Math.floor(props.months ?? 1) || 1));
</script>

<template>
  <CalendarPrimitive
    data-slot="calendar"
    :mode="props.mode"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :month="props.month"
    :default-month="props.defaultMonth"
    :min="props.min"
    :max="props.max"
    :unavailable="props.unavailable"
    :disabled="props.disabled"
    :read-only="props.readOnly"
    :deselectable="props.deselectable"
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
    :controller="props.controller"
    :debug="props.debug"
    :class="cn('w-fit p-3 select-none', props.class)"
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
    @update:month="emit('update:month', $event)"
    @month-change="(month, details) => emit('monthChange', month, details)"
    @focused-change="(date, details) => emit('focusedChange', date, details)"
    @anchor-change="(anchor, details) => emit('anchorChange', anchor, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <CalendarHeader>
          <CalendarPrevious />
          <div v-if="props.captionLayout === 'dropdown'" class="flex items-center gap-1.5">
            <CalendarMonthSelect />
            <CalendarYearSelect />
          </div>
          <CalendarHeading v-else />
          <CalendarNext />
        </CalendarHeader>
        <div class="flex flex-col gap-4 sm:flex-row">
          <CalendarGrid v-for="index in monthCount" :key="index - 1" :offset="index - 1" />
        </div>
      </slot>
    </template>
  </CalendarPrimitive>
</template>

<script setup lang="ts">
import type { DatePickerValue } from "@ui-sdk/vue/date-picker";
import { ref } from "vue";
import {
  CalendarGrid,
  CalendarHeader,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
  DatePickerPreset,
  DatePickerTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-date-picker";

const date = ref<DatePickerValue>("2026-12-04");
const range = ref<DatePickerValue>(["2026-12-04", "2026-12-10"]);
</script>

<template>
  <PreviewFrame class="min-h-80">
    <div class="flex w-full flex-wrap items-start justify-center gap-8 self-start">
      <div class="grid gap-1.5">
        <span class="text-sm font-medium">Single date</span>
        <DatePicker v-model="date" default-month="2026-12">
          <DatePickerInput aria-label="Date" placeholder="Select date" />
          <DatePickerTrigger />
          <DatePickerClear />
          <DatePickerContent>
            <div class="flex flex-col gap-3 sm:flex-row">
              <div
                class="flex flex-col gap-1 border-b pb-2 sm:w-32 sm:border-e sm:border-b-0 sm:pe-3 sm:pb-0"
              >
                <DatePickerPreset value="2026-12-04">Today</DatePickerPreset>
                <DatePickerPreset value="2026-12-05">Tomorrow</DatePickerPreset>
                <DatePickerPreset value="2026-12-11">In a week</DatePickerPreset>
              </div>
              <div>
                <CalendarHeader>
                  <CalendarPrevious />
                  <CalendarHeading />
                  <CalendarNext />
                </CalendarHeader>
                <CalendarGrid />
              </div>
            </div>
          </DatePickerContent>
          <DatePickerHint class="basis-full" />
        </DatePicker>
      </div>

      <div class="grid gap-1.5">
        <span class="text-sm font-medium">Date range</span>
        <DatePicker v-model="range" mode="range" default-month="2026-12" :months="2" />
      </div>
    </div>
  </PreviewFrame>
</template>

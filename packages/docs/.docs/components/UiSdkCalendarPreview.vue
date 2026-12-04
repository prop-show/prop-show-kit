<script setup lang="ts">
import type { CalendarValue } from "@ui-sdk/vue/calendar";
import { ref } from "vue";
import { Calendar } from "../../../ui/registry/ui-sdk/ui-sdk-calendar";

const date = ref<CalendarValue>("2026-12-04");
const range = ref<CalendarValue>({ start: "2026-12-04", end: "2026-12-10" });
</script>

<template>
  <PreviewFrame class="min-h-96">
    <div class="flex w-full flex-wrap items-start justify-center gap-6">
      <Calendar v-model="date" default-month="2026-12" class="rounded-md border shadow-xs" />
      <Calendar
        v-model="range"
        mode="range"
        default-month="2026-12"
        caption-layout="dropdown"
        class="rounded-md border shadow-xs"
      />
    </div>
  </PreviewFrame>
</template>

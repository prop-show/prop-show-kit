<script setup lang="ts">
import type { Anchor, Side } from "@ui-sdk/core";
import {
  DatePickerContent as DatePickerContentPrimitive,
  type DatePickerContentProps,
} from "@ui-sdk/vue/date-picker";
import { computed, inject, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import {
  CalendarGrid,
  CalendarHeader,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarYearSelect,
} from "../ui-sdk-calendar";

const props = withDefaults(
  defineProps<{
    side?: Side;
    align?: "start" | "center" | "end";
    sideOffset?: number;
    alignOffset?: number;
    collisionPadding?: number;
    arrowPadding?: number;
    anchor?: Anchor | string | null;
    finalFocus?: DatePickerContentProps["finalFocus"];
    keepMounted?: boolean;
    container?: Element | DocumentFragment | null;
    captionLayout?: "label" | "dropdown";
    class?: HTMLAttributes["class"];
  }>(),
  {
    align: "start",
    sideOffset: 4,
    keepMounted: undefined,
    captionLayout: "label",
  },
);

const getMonths = inject<() => number>("ui-sdk-date-picker-months", () => 1);
const monthCount = computed(() => getMonths());
</script>

<template>
  <DatePickerContentPrimitive
    data-slot="date-picker-content"
    :side="props.side"
    :align="props.align"
    :side-offset="props.sideOffset"
    :align-offset="props.alignOffset"
    :collision-padding="props.collisionPadding"
    :arrow-padding="props.arrowPadding"
    :anchor="props.anchor"
    :final-focus="props.finalFocus"
    :keep-mounted="props.keepMounted"
    :container="props.container"
    :class="
      cn(
        'z-50 w-auto origin-(--transform-origin) rounded-md border bg-popover p-3 text-popover-foreground shadow-md outline-hidden select-none motion-safe:data-open:animate-in motion-safe:data-open:fade-in-0 motion-safe:data-open:zoom-in-95 motion-safe:data-closed:animate-out motion-safe:data-closed:fade-out-0 motion-safe:data-closed:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 [&[hidden]]:hidden',
        props.class,
      )
    "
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
  </DatePickerContentPrimitive>
</template>

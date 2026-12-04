<script setup lang="ts">
import {
  DatePickerPreset as DatePickerPresetPrimitive,
  type DatePickerValue,
} from "@ui-sdk/vue/date-picker";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonVariants } from "../ui-sdk-button";

const props = withDefaults(
  defineProps<{
    value: DatePickerValue;
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    variant: "ghost",
    size: "sm",
  },
);
</script>

<template>
  <DatePickerPresetPrimitive
    data-slot="date-picker-preset"
    :value="props.value"
    :class="
      cn(
        buttonVariants({ variant: props.variant, size: props.size }),
        'w-full justify-start font-normal data-selected:bg-accent data-selected:font-medium data-selected:text-accent-foreground',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </DatePickerPresetPrimitive>
</template>

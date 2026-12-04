<script setup lang="ts">
import { CalendarIcon } from "@lucide/vue";
import { DatePickerTrigger as DatePickerTriggerPrimitive } from "@ui-sdk/vue/date-picker";
import { useSlots, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonVariants } from "../ui-sdk-button";

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    variant: "outline",
    size: undefined,
  },
);

const slots = useSlots();
</script>

<template>
  <DatePickerTriggerPrimitive
    data-slot="date-picker-trigger"
    :class="
      cn(
        buttonVariants({
          variant: props.variant,
          size: props.size ?? (slots.default ? 'default' : 'icon'),
        }),
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <CalendarIcon aria-hidden="true" class="size-4" />
      </slot>
    </template>
  </DatePickerTriggerPrimitive>
</template>

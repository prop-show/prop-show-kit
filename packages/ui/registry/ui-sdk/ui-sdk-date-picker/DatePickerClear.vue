<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { DatePickerClear as DatePickerClearPrimitive } from "@ui-sdk/vue/date-picker";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonVariants } from "../ui-sdk-button";

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    variant: "ghost",
    size: "icon-sm",
  },
);
</script>

<template>
  <DatePickerClearPrimitive
    data-slot="date-picker-clear"
    :class="
      cn(
        buttonVariants({ variant: props.variant, size: props.size }),
        'text-muted-foreground hover:text-foreground data-empty:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <XIcon aria-hidden="true" class="size-4" />
        <span class="sr-only">Clear date</span>
      </slot>
    </template>
  </DatePickerClearPrimitive>
</template>

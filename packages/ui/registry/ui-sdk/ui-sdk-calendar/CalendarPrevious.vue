<script setup lang="ts">
import { ChevronLeftIcon } from "@lucide/vue";
import { CalendarPrevious as CalendarPreviousPrimitive } from "@ui-sdk/vue/calendar";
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
    variant: "outline",
    size: "icon-sm",
  },
);
</script>

<template>
  <CalendarPreviousPrimitive
    data-slot="calendar-previous"
    :class="
      cn(
        buttonVariants({ variant: props.variant, size: props.size }),
        'size-7 bg-transparent p-0 opacity-70 hover:opacity-100 data-disabled:pointer-events-none data-disabled:opacity-30',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <ChevronLeftIcon aria-hidden="true" class="size-4" />
      </slot>
    </template>
  </CalendarPreviousPrimitive>
</template>

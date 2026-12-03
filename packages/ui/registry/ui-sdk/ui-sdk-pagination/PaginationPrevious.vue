<script setup lang="ts">
import { ChevronLeftIcon } from "@lucide/vue";
import { PaginationPrevious as PaginationPreviousPrimitive } from "@ui-sdk/vue/pagination";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonVariants } from "../ui-sdk-button";

const props = withDefaults(
  defineProps<{
    size?: ButtonVariants["size"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    size: "default",
  },
);
</script>

<template>
  <PaginationPreviousPrimitive
    data-slot="pagination-previous"
    aria-label="Go to previous page"
    :class="
      cn(
        buttonVariants({ variant: 'ghost', size: props.size }),
        'gap-1 px-2.5 sm:pl-2.5 data-disabled:pointer-events-none',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot>
      <ChevronLeftIcon aria-hidden="true" />
      <span class="hidden sm:block">Previous</span>
    </slot>
  </PaginationPreviousPrimitive>
</template>

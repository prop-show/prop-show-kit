<script setup lang="ts">
import { ChevronRightIcon } from "@lucide/vue";
import { PaginationNext as PaginationNextPrimitive } from "@ui-sdk/vue/pagination";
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
  <PaginationNextPrimitive
    data-slot="pagination-next"
    aria-label="Go to next page"
    :class="
      cn(
        buttonVariants({ variant: 'ghost', size: props.size }),
        'gap-1 px-2.5 sm:pr-2.5 data-disabled:pointer-events-none',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot>
      <span class="hidden sm:block">Next</span>
      <ChevronRightIcon aria-hidden="true" />
    </slot>
  </PaginationNextPrimitive>
</template>

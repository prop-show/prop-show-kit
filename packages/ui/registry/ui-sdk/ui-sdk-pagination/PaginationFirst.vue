<script setup lang="ts">
import { ChevronsLeftIcon } from "@lucide/vue";
import { PaginationFirst as PaginationFirstPrimitive } from "@ui-sdk/vue/pagination";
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
  <PaginationFirstPrimitive
    data-slot="pagination-first"
    aria-label="Go to first page"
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
      <ChevronsLeftIcon aria-hidden="true" />
      <span class="hidden sm:block">First</span>
    </slot>
  </PaginationFirstPrimitive>
</template>

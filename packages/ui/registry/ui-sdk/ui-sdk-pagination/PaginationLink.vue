<script setup lang="ts">
import { PaginationLink as PaginationLinkPrimitive } from "@ui-sdk/vue/pagination";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonVariants } from "../ui-sdk-button";

const props = withDefaults(
  defineProps<{
    page: number;
    size?: ButtonVariants["size"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    size: "icon",
  },
);
</script>

<template>
  <PaginationLinkPrimitive
    data-slot="pagination-link"
    :page="props.page"
    :class="
      cn(
        buttonVariants({ variant: 'ghost', size: props.size }),
        'data-current:border data-current:bg-background data-current:shadow-xs data-current:hover:bg-accent data-current:hover:text-accent-foreground dark:data-current:border-input dark:data-current:bg-input/30 dark:data-current:hover:bg-input/50 data-disabled:pointer-events-none',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot>{{ props.page }}</slot>
  </PaginationLinkPrimitive>
</template>

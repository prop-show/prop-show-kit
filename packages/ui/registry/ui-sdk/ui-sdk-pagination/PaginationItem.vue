<script setup lang="ts">
import { PaginationItem as PaginationItemPrimitive } from "@ui-sdk/vue/pagination";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <PaginationItemPrimitive data-slot="pagination-item" :class="cn('list-none', props.class)">
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </PaginationItemPrimitive>
</template>

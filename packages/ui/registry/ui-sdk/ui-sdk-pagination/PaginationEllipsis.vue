<script setup lang="ts">
import { MoreHorizontalIcon } from "@lucide/vue";
import { PaginationEllipsis as PaginationEllipsisPrimitive } from "@ui-sdk/vue/pagination";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <PaginationEllipsisPrimitive
    data-slot="pagination-ellipsis"
    :class="cn('flex size-9 items-center justify-center', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot>
      <MoreHorizontalIcon aria-hidden="true" class="size-4" />
      <span class="sr-only">More pages</span>
    </slot>
  </PaginationEllipsisPrimitive>
</template>

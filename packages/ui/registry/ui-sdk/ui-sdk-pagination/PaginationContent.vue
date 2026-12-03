<script setup lang="ts">
import { PaginationList } from "@ui-sdk/vue/pagination";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <PaginationList
    data-slot="pagination-content"
    :class="cn('m-0 flex list-none flex-row items-center gap-1 p-0', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="slotProps"><slot v-bind="slotProps" /></template>
  </PaginationList>
</template>

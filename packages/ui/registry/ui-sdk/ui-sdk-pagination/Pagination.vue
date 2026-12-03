<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  Pagination as PaginationPrimitive,
  type PaginationController,
  type PaginationPageChangeReason,
} from "@ui-sdk/vue/pagination";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    page?: number;
    modelValue?: number;
    defaultPage?: number;
    pageCount?: number;
    total?: number;
    pageSize?: number;
    siblings?: number;
    boundaries?: number;
    getHref?: (page: number) => string;
    disabled?: boolean;
    controller?: PaginationController;
    class?: HTMLAttributes["class"];
  }>(),
  {
    page: undefined,
    modelValue: undefined,
    defaultPage: undefined,
    pageCount: undefined,
    total: undefined,
    pageSize: undefined,
    siblings: undefined,
    boundaries: undefined,
    getHref: undefined,
    disabled: undefined,
    controller: undefined,
  },
);

const emit = defineEmits<{
  "update:page": [page: number];
  "update:modelValue": [page: number];
  pageChange: [page: number, details: ChangeDetails<PaginationPageChangeReason>];
}>();
</script>

<template>
  <PaginationPrimitive
    data-slot="pagination"
    aria-label="pagination"
    :page="props.page"
    :model-value="props.modelValue"
    :default-page="props.defaultPage"
    :page-count="props.pageCount"
    :total="props.total"
    :page-size="props.pageSize"
    :siblings="props.siblings"
    :boundaries="props.boundaries"
    :get-href="props.getHref"
    :disabled="props.disabled"
    :controller="props.controller"
    :class="cn('mx-auto flex w-full justify-center', props.class)"
    @update:page="emit('update:page', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @page-change="(page, details) => emit('pageChange', page, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="slotProps"><slot v-bind="slotProps" /></template>
  </PaginationPrimitive>
</template>

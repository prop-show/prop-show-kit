<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import type { AsyncOptionsStatus } from "@ui-sdk/core/async-options";
import {
  Command as CommandPrimitive,
  type CommandActionDetails,
  type CommandController,
  type CommandData,
  type CommandPagesChangeReason,
  type CommandQueryChangeReason,
  type CommandValueChangeDetails,
  type ListAnnouncement,
  type SearchFilter,
} from "@ui-sdk/vue/command";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value?: string | null;
    modelValue?: string | null;
    defaultValue?: string | null;
    query?: string;
    defaultQuery?: string;
    pages?: string[];
    defaultPages?: string[];
    pendingAnnouncement?: string;
    onAction?: (value: string, details: CommandActionDetails) => unknown;
    items?: CommandData;
    emptyItems?: CommandData;
    filter?: SearchFilter<string>;
    announcement?: (change: ListAnnouncement) => string | null | undefined;
    autoHighlight?: boolean;
    loop?: boolean;
    status?: AsyncOptionsStatus;
    controller?: CommandController;
    debug?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
    query: undefined,
    defaultQuery: undefined,
    pages: undefined,
    defaultPages: undefined,
    filter: undefined,
    autoHighlight: undefined,
    loop: undefined,
    debug: undefined,
  },
);

const emit = defineEmits<{
  "update:value": [value: string | null];
  "update:modelValue": [value: string | null];
  valueChange: [value: string | null, details: CommandValueChangeDetails];
  "update:query": [query: string];
  queryChange: [query: string, details: ChangeDetails<CommandQueryChangeReason>];
  "update:pages": [pages: string[]];
  pagesChange: [pages: string[], details: ChangeDetails<CommandPagesChangeReason>];
  loadMore: [];
}>();
</script>

<template>
  <CommandPrimitive
    data-slot="command"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :query="props.query"
    :default-query="props.defaultQuery"
    :pages="props.pages"
    :default-pages="props.defaultPages"
    :pending-announcement="props.pendingAnnouncement"
    :on-action="props.onAction"
    :items="props.items"
    :empty-items="props.emptyItems"
    :filter="props.filter"
    :announcement="props.announcement"
    :auto-highlight="props.autoHighlight"
    :loop="props.loop"
    :status="props.status"
    :controller="props.controller"
    :debug="props.debug"
    :class="
      cn(
        'flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground',
        props.class,
      )
    "
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
    @update:query="emit('update:query', $event)"
    @query-change="(query, details) => emit('queryChange', query, details)"
    @update:pages="emit('update:pages', $event)"
    @pages-change="(pages, details) => emit('pagesChange', pages, details)"
    @load-more="emit('loadMore')"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </CommandPrimitive>
</template>

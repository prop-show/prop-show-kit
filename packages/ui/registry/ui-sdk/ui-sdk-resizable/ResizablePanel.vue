<script setup lang="ts">
import {
  ResizablePanel as ResizablePanelPrimitive,
  type ResizableSize,
} from "@ui-sdk/vue/resizable";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    id?: string;
    defaultSize?: ResizableSize;
    minSize?: ResizableSize;
    maxSize?: ResizableSize;
    collapsible?: boolean;
    collapsedSize?: ResizableSize;
    class?: HTMLAttributes["class"];
  }>(),
  {
    id: undefined,
    defaultSize: undefined,
    minSize: undefined,
    maxSize: undefined,
    collapsible: undefined,
    collapsedSize: undefined,
  },
);
</script>

<template>
  <ResizablePanelPrimitive
    data-slot="resizable-panel"
    :id="props.id"
    :default-size="props.defaultSize"
    :min-size="props.minSize"
    :max-size="props.maxSize"
    :collapsible="props.collapsible"
    :collapsed-size="props.collapsedSize"
    :class="cn(props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </ResizablePanelPrimitive>
</template>

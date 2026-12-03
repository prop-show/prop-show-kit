<script setup lang="ts">
import {
  Resizable as ResizablePrimitive,
  type ResizableController,
  type ResizableLayoutChangeDetails,
  type ResizableLayoutCommitDetails,
  type ResizableStorage,
} from "@ui-sdk/vue/resizable";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    layout?: number[];
    modelValue?: number[];
    defaultLayout?: number[];
    orientation?: "horizontal" | "vertical";
    disabled?: boolean;
    step?: number;
    largeStep?: number;
    autoSaveId?: string;
    storage?: ResizableStorage;
    controller?: ResizableController;
    class?: HTMLAttributes["class"];
  }>(),
  {
    layout: undefined,
    modelValue: undefined,
    defaultLayout: undefined,
    orientation: undefined,
    disabled: undefined,
    step: undefined,
    largeStep: undefined,
    autoSaveId: undefined,
    storage: undefined,
    controller: undefined,
  },
);

const emit = defineEmits<{
  "update:layout": [value: number[]];
  "update:modelValue": [value: number[]];
  layoutChange: [layout: number[], details: ResizableLayoutChangeDetails];
  layoutCommit: [layout: number[], details: ResizableLayoutCommitDetails];
}>();
</script>

<template>
  <ResizablePrimitive
    data-slot="resizable-panel-group"
    :layout="props.layout"
    :model-value="props.modelValue"
    :default-layout="props.defaultLayout"
    :orientation="props.orientation"
    :disabled="props.disabled"
    :step="props.step"
    :large-step="props.largeStep"
    :auto-save-id="props.autoSaveId"
    :storage="props.storage"
    :controller="props.controller"
    :class="cn('flex h-full w-full data-[orientation=vertical]:flex-col', props.class)"
    @update:layout="emit('update:layout', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @layout-change="(layout, details) => emit('layoutChange', layout, details)"
    @layout-commit="(layout, details) => emit('layoutCommit', layout, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </ResizablePrimitive>
</template>

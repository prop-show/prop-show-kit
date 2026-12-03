<script setup lang="ts">
import { GripVerticalIcon } from "@lucide/vue";
import { ResizableHandle as ResizableHandlePrimitive } from "@ui-sdk/vue/resizable";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    disabled?: boolean;
    withHandle?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
    withHandle: false,
  },
);
</script>

<template>
  <ResizableHandlePrimitive
    data-slot="resizable-handle"
    :disabled="props.disabled"
    :class="
      cn(
        'bg-border focus-visible:ring-ring relative flex w-px cursor-col-resize items-center justify-center after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-hidden data-[orientation=vertical]:h-px data-[orientation=vertical]:w-full data-[orientation=vertical]:cursor-row-resize data-[orientation=vertical]:after:left-0 data-[orientation=vertical]:after:h-1 data-[orientation=vertical]:after:w-full data-[orientation=vertical]:after:translate-x-0 data-[orientation=vertical]:after:-translate-y-1/2 data-disabled:pointer-events-none data-disabled:cursor-default data-disabled:opacity-50 [&[data-orientation=vertical]>div]:rotate-90',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="props.withHandle">
      <slot>
        <div class="bg-border z-10 flex h-4 w-3 items-center justify-center rounded-xs border">
          <GripVerticalIcon aria-hidden="true" class="size-2.5" />
        </div>
      </slot>
    </template>
  </ResizableHandlePrimitive>
</template>

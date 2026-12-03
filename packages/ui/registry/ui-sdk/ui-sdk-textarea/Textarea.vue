<script setup lang="ts">
import { Textarea as TextareaPrimitive, type TextareaSubmitDetails } from "@ui-sdk/vue/textarea";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  modelValue?: string;
  defaultValue?: string;
  autoResize?: boolean;
  submitShortcut?: "enter" | "mod+enter";
  onSubmit?: (value: string, details: TextareaSubmitDetails) => void;
  class?: HTMLAttributes["class"];
}>();

const emit = defineEmits<{ "update:modelValue": [value: string] }>();
</script>

<template>
  <TextareaPrimitive
    data-slot="textarea"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :auto-resize="props.autoResize"
    :submit-shortcut="props.submitShortcut"
    :on-submit="props.onSubmit"
    :class="
      cn(
        'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs motion-safe:transition-[color,box-shadow] outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        props.class,
      )
    "
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
  </TextareaPrimitive>
</template>

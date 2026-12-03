<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import { Toggle as TogglePrimitive, type TogglePressedChangeReason } from "@ui-sdk/vue/toggle";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { toggleVariants, type ToggleVariants } from "./index";

const props = withDefaults(
  defineProps<{
    pressed?: boolean;
    modelValue?: boolean;
    defaultPressed?: boolean;
    value?: string;
    disabled?: boolean;
    focusableWhenDisabled?: boolean;
    variant?: ToggleVariants["variant"];
    size?: ToggleVariants["size"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    pressed: undefined,
    modelValue: undefined,
    defaultPressed: undefined,
    disabled: undefined,
    focusableWhenDisabled: undefined,
    variant: "default",
    size: "default",
  },
);

const emit = defineEmits<{
  "update:pressed": [pressed: boolean];
  "update:modelValue": [pressed: boolean];
  pressedChange: [pressed: boolean, details: ChangeDetails<TogglePressedChangeReason>];
}>();
</script>

<template>
  <TogglePrimitive
    data-slot="toggle"
    :pressed="props.pressed"
    :model-value="props.modelValue"
    :default-pressed="props.defaultPressed"
    :value="props.value"
    :disabled="props.disabled"
    :focusable-when-disabled="props.focusableWhenDisabled"
    :class="cn(toggleVariants({ variant: props.variant, size: props.size }), props.class)"
    @update:pressed="emit('update:pressed', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @pressed-change="(pressed, details) => emit('pressedChange', pressed, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </TogglePrimitive>
</template>

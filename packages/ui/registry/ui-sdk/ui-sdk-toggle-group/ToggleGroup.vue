<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  ToggleGroup as ToggleGroupPrimitive,
  type ToggleGroupOrientation,
  type ToggleGroupValueChangeReason,
} from "@ui-sdk/vue/toggle";
import { computed, provide, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import type { ToggleVariants } from "../ui-sdk-toggle";
import { toggleGroupContextKey } from "./index";

const props = withDefaults(
  defineProps<{
    value?: string[];
    modelValue?: string[];
    defaultValue?: string[];
    multiple?: boolean;
    deselectable?: boolean;
    disabled?: boolean;
    orientation?: ToggleGroupOrientation;
    loop?: boolean;
    variant?: ToggleVariants["variant"];
    size?: ToggleVariants["size"];
    spacing?: number;
    class?: HTMLAttributes["class"];
  }>(),
  {
    multiple: undefined,
    deselectable: undefined,
    disabled: undefined,
    loop: undefined,
    variant: "default",
    size: "default",
    spacing: 0,
  },
);

const emit = defineEmits<{
  "update:value": [value: string[]];
  "update:modelValue": [value: string[]];
  valueChange: [value: string[], details: ChangeDetails<ToggleGroupValueChangeReason>];
}>();

provide(toggleGroupContextKey, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  spacing: computed(() => props.spacing),
});
</script>

<template>
  <ToggleGroupPrimitive
    data-slot="toggle-group"
    :data-variant="props.variant"
    :data-size="props.size"
    :data-spacing="props.spacing"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :multiple="props.multiple"
    :deselectable="props.deselectable"
    :disabled="props.disabled"
    :orientation="props.orientation"
    :loop="props.loop"
    :style="{ '--gap': props.spacing }"
    :class="
      cn(
        'group/toggle-group flex w-fit items-center gap-[--spacing(var(--gap))] rounded-md data-[spacing=0]:data-[variant=outline]:shadow-xs',
        props.class,
      )
    "
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </ToggleGroupPrimitive>
</template>

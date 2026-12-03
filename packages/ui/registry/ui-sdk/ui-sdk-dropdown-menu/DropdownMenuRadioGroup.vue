<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import type { MenuValueChangeReason } from "@ui-sdk/core/menu";
import { MenuRadioGroup as MenuRadioGroupPrimitive } from "@ui-sdk/vue/menu";
import { type HTMLAttributes, provide } from "vue";
import { cn } from "@/lib/utils";
import { DROPDOWN_MENU_GROUP_KEY } from "./context";

const props = withDefaults(
  defineProps<{
    name?: string;
    value?: string | null;
    modelValue?: string | null;
    defaultValue?: string | null;
    class?: HTMLAttributes["class"];
  }>(),
  {
    name: undefined,
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
  },
);

const emit = defineEmits<{
  "update:value": [value: string];
  "update:modelValue": [value: string];
  valueChange: [value: string, details: ChangeDetails<MenuValueChangeReason>];
}>();

provide(DROPDOWN_MENU_GROUP_KEY, true);
</script>

<template>
  <MenuRadioGroupPrimitive
    data-slot="dropdown-menu-radio-group"
    :name="props.name"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :class="cn(props.class)"
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </MenuRadioGroupPrimitive>
</template>

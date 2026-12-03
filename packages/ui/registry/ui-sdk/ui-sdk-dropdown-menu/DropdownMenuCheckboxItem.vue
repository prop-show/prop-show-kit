<script setup lang="ts">
import { CheckIcon } from "@lucide/vue";
import type { ChangeDetails } from "@ui-sdk/core";
import type { MenuCheckedChangeReason } from "@ui-sdk/core/menu";
import { MenuCheckboxItem as MenuCheckboxItemPrimitive, MenuItemIndicator } from "@ui-sdk/vue/menu";
import { computed, type HTMLAttributes, useId } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value?: string;
    label?: string;
    disabled?: boolean;
    checked?: boolean;
    modelValue?: boolean;
    defaultChecked?: boolean;
    closeOnSelect?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    label: undefined,
    disabled: undefined,
    checked: undefined,
    modelValue: undefined,
    defaultChecked: undefined,
    closeOnSelect: undefined,
  },
);

const emit = defineEmits<{
  "update:checked": [checked: boolean];
  "update:modelValue": [checked: boolean];
  checkedChange: [checked: boolean, details: ChangeDetails<MenuCheckedChangeReason>];
}>();

const generatedId = useId();
const itemValue = computed(() => props.value ?? generatedId);
</script>

<template>
  <MenuCheckboxItemPrimitive
    data-slot="dropdown-menu-checkbox-item"
    :value="itemValue"
    :label="props.label"
    :disabled="props.disabled"
    :checked="props.checked"
    :model-value="props.modelValue"
    :default-checked="props.defaultChecked"
    :close-on-select="props.closeOnSelect"
    :class="
      cn(
        'relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
        props.class,
      )
    "
    @update:checked="emit('update:checked', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @checked-change="(checked, details) => emit('checkedChange', checked, details)"
  >
    <span class="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
      <MenuItemIndicator>
        <slot name="indicator-icon">
          <CheckIcon aria-hidden="true" class="size-4" />
        </slot>
      </MenuItemIndicator>
    </span>
    <slot />
  </MenuCheckboxItemPrimitive>
</template>

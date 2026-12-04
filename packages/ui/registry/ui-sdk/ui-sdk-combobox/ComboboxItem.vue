<script setup lang="ts" generic="T">
import { CheckIcon } from "@lucide/vue";
import {
  ComboboxItem as ComboboxItemPrimitive,
  ComboboxItemIndicator,
  ComboboxItemText,
} from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  value: T;
  disabled?: boolean;
  label?: string;
  keywords?: string[];
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxItemPrimitive
    data-slot="combobox-item"
    :value="props.value"
    :disabled="props.disabled"
    :label="props.label"
    :keywords="props.keywords"
    :class="
      cn(
        'relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 ps-2 pe-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-inherit [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 [&_svg:not([class*=text-])]:text-muted-foreground [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <ComboboxItemText><slot /></ComboboxItemText>
    <span class="pointer-events-none absolute end-2 flex size-3.5 items-center justify-center">
      <ComboboxItemIndicator>
        <slot name="indicator-icon">
          <CheckIcon aria-hidden="true" class="size-4" />
        </slot>
      </ComboboxItemIndicator>
    </span>
  </ComboboxItemPrimitive>
</template>

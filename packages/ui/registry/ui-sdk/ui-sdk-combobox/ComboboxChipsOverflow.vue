<script setup lang="ts">
import { ComboboxChipsOverflow as ComboboxChipsOverflowPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxChipsOverflowPrimitive
    data-slot="combobox-chips-overflow"
    :class="
      cn(
        'inline-flex h-6 items-center rounded-sm bg-muted px-2 text-xs font-medium text-muted-foreground [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">+{{ part.state.count }} more</slot>
    </template>
  </ComboboxChipsOverflowPrimitive>
</template>

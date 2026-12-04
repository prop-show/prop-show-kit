<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { ComboboxChipRemove as ComboboxChipRemovePrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxChipRemovePrimitive
    data-slot="combobox-chip-remove"
    :class="
      cn(
        '-me-1 inline-flex size-4 items-center justify-center rounded-xs text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-3',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <XIcon aria-hidden="true" class="size-3" />
        <span class="sr-only">Remove</span>
      </slot>
    </template>
  </ComboboxChipRemovePrimitive>
</template>

<script setup lang="ts">
import { MinusIcon } from "@lucide/vue";
import { NumberInputDecrement } from "@ui-sdk/vue/number-input";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    disabled?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
  },
);
</script>

<template>
  <NumberInputDecrement
    data-slot="number-field-decrement"
    aria-label="Decrease"
    :disabled="props.disabled"
    :class="
      cn(
        'text-muted-foreground hover:text-foreground absolute top-1/2 left-0 -translate-y-1/2 p-3 disabled:cursor-not-allowed disabled:opacity-20 data-disabled:cursor-not-allowed data-disabled:opacity-20',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot>
      <MinusIcon aria-hidden="true" class="size-4" />
    </slot>
  </NumberInputDecrement>
</template>

<script setup lang="ts">
import { FieldSet as FieldSetPrimitive } from "@ui-sdk/vue/field";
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
  <FieldSetPrimitive
    data-slot="field-set"
    :disabled="props.disabled"
    :class="
      cn(
        'm-0 flex flex-col gap-6 border-0 p-0 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </FieldSetPrimitive>
</template>

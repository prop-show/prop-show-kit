<script setup lang="ts">
import { Field as FieldPrimitive } from "@ui-sdk/vue/field";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { fieldVariants, type FieldVariants } from ".";

const props = withDefaults(
  defineProps<{
    name?: string;
    disabled?: boolean;
    invalid?: boolean;
    orientation?: FieldVariants["orientation"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    name: undefined,
    disabled: undefined,
    invalid: undefined,
    orientation: "vertical",
  },
);
</script>

<template>
  <FieldPrimitive
    role="group"
    data-slot="field"
    :data-orientation="props.orientation"
    :name="props.name"
    :disabled="props.disabled"
    :invalid="props.invalid"
    :class="cn(fieldVariants({ orientation: props.orientation }), props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </FieldPrimitive>
</template>

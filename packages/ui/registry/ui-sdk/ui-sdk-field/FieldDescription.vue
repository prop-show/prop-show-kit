<script setup lang="ts">
import { FieldDescription as FieldDescriptionPrimitive } from "@ui-sdk/vue/field";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <FieldDescriptionPrimitive
    data-slot="field-description"
    :class="
      cn(
        'text-muted-foreground m-0 text-sm leading-normal font-normal group-has-[[data-orientation=horizontal]]/field:text-balance last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5 [&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </FieldDescriptionPrimitive>
</template>

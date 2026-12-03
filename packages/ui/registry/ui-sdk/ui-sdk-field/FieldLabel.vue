<script setup lang="ts">
import { FieldLabel as FieldLabelPrimitive } from "@ui-sdk/vue/field";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <FieldLabelPrimitive
    data-slot="field-label"
    :class="
      cn(
        'group/field-label peer/field-label flex w-fit items-center gap-2 text-sm leading-snug font-medium select-none group-data-disabled/field:pointer-events-none group-data-disabled/field:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4 has-data-checked:bg-primary/5 has-data-checked:border-primary dark:has-data-checked:bg-primary/10',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </FieldLabelPrimitive>
</template>

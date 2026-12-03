<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue";
import {
  AccordionHeader,
  AccordionTrigger as AccordionTriggerPrimitive,
} from "@ui-sdk/vue/accordion";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<{
    value?: string;
    disabled?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
  },
);
</script>

<template>
  <AccordionHeader data-slot="accordion-header" :value="props.value" class="m-0 flex">
    <AccordionTriggerPrimitive
      v-bind="$attrs"
      data-slot="accordion-trigger"
      :value="props.value"
      :disabled="props.disabled"
      :class="
        cn(
          'focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium motion-safe:transition-all outline-none hover:underline focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 [&[data-open]>svg]:rotate-180',
          props.class,
        )
      "
    >
      <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
      <slot />
      <slot name="icon">
        <ChevronDownIcon
          aria-hidden="true"
          class="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 motion-safe:transition-transform motion-safe:duration-200"
        />
      </slot>
    </AccordionTriggerPrimitive>
  </AccordionHeader>
</template>

<script setup lang="ts">
import { AccordionPanel as AccordionPanelPrimitive } from "@ui-sdk/vue/accordion";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value?: string;
    keepMounted?: boolean;
    hiddenUntilFound?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    keepMounted: undefined,
    hiddenUntilFound: undefined,
  },
);
</script>

<template>
  <AccordionPanelPrimitive
    data-slot="accordion-content"
    :value="props.value"
    :keep-mounted="props.keepMounted"
    :hidden-until-found="props.hiddenUntilFound"
    class="h-(--accordion-panel-height) overflow-hidden text-sm motion-safe:transition-[height] motion-safe:duration-200 motion-safe:ease-out data-starting-style:h-0 data-ending-style:h-0"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <div :class="cn('pt-0 pb-4', props.class)">
      <slot />
    </div>
  </AccordionPanelPrimitive>
</template>

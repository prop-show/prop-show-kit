<script setup lang="ts">
import { Separator as SeparatorPrimitive, type SeparatorOrientation } from "@ui-sdk/vue/separator";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    orientation?: SeparatorOrientation;
    decorative?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    orientation: "horizontal",
    decorative: true,
  },
);
</script>

<template>
  <SeparatorPrimitive
    data-slot="separator"
    :orientation="props.orientation"
    :decorative="props.decorative"
    :class="
      cn(
        'bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
  </SeparatorPrimitive>
</template>

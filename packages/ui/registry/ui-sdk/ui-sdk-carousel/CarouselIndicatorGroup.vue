<script setup lang="ts">
import {
  CarouselIndicatorGroup as CarouselIndicatorGroupPrimitive,
  type CarouselController,
} from "@ui-sdk/vue/carousel";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  controller?: CarouselController;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CarouselIndicatorGroupPrimitive
    data-slot="carousel-indicator-group"
    :controller="props.controller"
    :class="cn('mt-4 flex items-center justify-center gap-1.5', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </CarouselIndicatorGroupPrimitive>
</template>

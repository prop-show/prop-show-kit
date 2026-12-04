<script setup lang="ts">
import { CarouselItem as CarouselItemPrimitive } from "@ui-sdk/vue/carousel";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CarouselItemPrimitive
    data-slot="carousel-item"
    :class="cn('min-w-0 shrink-0 grow-0 basis-full', props.class)"
  >
    <slot />
  </CarouselItemPrimitive>
</template>

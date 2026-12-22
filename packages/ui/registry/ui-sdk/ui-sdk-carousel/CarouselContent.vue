<script setup lang="ts">
import {
  CarouselContent as CarouselContentPrimitive,
  CarouselViewport as CarouselViewportPrimitive,
} from "@ui-sdk/vue/carousel";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

defineOptions({
  inheritAttrs: false,
});

const props = defineProps<{
  viewportClass?: HTMLAttributes["class"];
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CarouselViewportPrimitive
    data-slot="carousel-viewport"
    :class="cn('w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', props.viewportClass)"
  >
    <CarouselContentPrimitive
      v-bind="$attrs"
      data-slot="carousel-content"
      :class="
        cn(
          'flex gap-4 data-[orientation=vertical]:h-full data-[orientation=vertical]:flex-col',
          props.class,
        )
      "
    >
      <slot />
    </CarouselContentPrimitive>
  </CarouselViewportPrimitive>
</template>

<style scoped>
@layer components {
  [data-slot="carousel-viewport"][data-orientation="vertical"] {
    height: 16rem;
  }
}
</style>

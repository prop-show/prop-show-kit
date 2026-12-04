<script setup lang="ts">
import { CarouselIndicator as CarouselIndicatorPrimitive } from "@ui-sdk/vue/carousel";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    page?: number;
    class?: HTMLAttributes["class"];
  }>(),
  {
    page: undefined,
  },
);
</script>

<template>
  <CarouselIndicatorPrimitive
    data-slot="carousel-indicator"
    :page="props.page"
    :class="
      cn(
        'size-2 rounded-full bg-muted-foreground/30 transition-all outline-none hover:bg-muted-foreground/50 focus-visible:ring-2 focus-visible:ring-ring data-selected:w-5 data-selected:bg-primary [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <span class="sr-only">Go to slide {{ part.state.page }}</span>
      </slot>
    </template>
  </CarouselIndicatorPrimitive>
</template>

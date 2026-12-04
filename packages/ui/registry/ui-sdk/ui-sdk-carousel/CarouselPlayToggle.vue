<script setup lang="ts">
import { PauseIcon, PlayIcon } from "@lucide/vue";
import {
  CarouselPlayToggle as CarouselPlayTogglePrimitive,
  type CarouselController,
} from "@ui-sdk/vue/carousel";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonVariants } from "../ui-sdk-button";

const props = withDefaults(
  defineProps<{
    controller?: CarouselController;
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    variant: "outline",
    size: "icon-sm",
  },
);
</script>

<template>
  <CarouselPlayTogglePrimitive
    data-slot="carousel-play-toggle"
    :controller="props.controller"
    :class="
      cn(buttonVariants({ variant: props.variant, size: props.size }), 'rounded-full', props.class)
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <PauseIcon v-if="part.state.playing" aria-hidden="true" class="size-3.5" />
        <PlayIcon v-else aria-hidden="true" class="size-3.5" />
        <span class="sr-only">{{ part.state.playing ? "Pause slides" : "Play slides" }}</span>
      </slot>
    </template>
  </CarouselPlayTogglePrimitive>
</template>

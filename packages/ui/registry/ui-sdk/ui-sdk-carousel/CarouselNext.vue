<script setup lang="ts">
import { ArrowRightIcon } from "@lucide/vue";
import {
  CarouselNext as CarouselNextPrimitive,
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
  <CarouselNextPrimitive
    data-slot="carousel-next"
    :controller="props.controller"
    :class="
      cn(
        buttonVariants({ variant: props.variant, size: props.size }),
        'absolute size-8 rounded-full [[data-slot=carousel][data-orientation=horizontal]_&]:-end-12 [[data-slot=carousel][data-orientation=horizontal]_&]:top-1/2 [[data-slot=carousel][data-orientation=horizontal]_&]:-translate-y-1/2 [[data-slot=carousel][data-orientation=vertical]_&]:-bottom-12 [[data-slot=carousel][data-orientation=vertical]_&]:left-1/2 [[data-slot=carousel][data-orientation=vertical]_&]:-translate-x-1/2 [[data-slot=carousel][data-orientation=vertical]_&]:rotate-90',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <slot v-bind="part">
        <ArrowRightIcon aria-hidden="true" class="size-4" />
        <span class="sr-only">Next slide</span>
      </slot>
    </template>
  </CarouselNextPrimitive>
</template>

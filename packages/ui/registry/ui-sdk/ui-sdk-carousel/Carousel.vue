<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  Carousel as CarouselPrimitive,
  type CarouselAlign,
  type CarouselController,
  type CarouselOrientation,
  type CarouselPageChangeReason,
  type CarouselPlayingChangeReason,
  type CarouselSlidesPerPage,
} from "@ui-sdk/vue/carousel";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    page?: number;
    modelValue?: number;
    defaultPage?: number;
    playing?: boolean;
    defaultPlaying?: boolean;
    interval?: number;
    orientation?: CarouselOrientation;
    align?: CarouselAlign;
    slidesPerPage?: CarouselSlidesPerPage;
    loop?: boolean;
    skipSnaps?: boolean;
    dragFree?: boolean;
    drag?: boolean;
    controller?: CarouselController;
    debug?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    page: undefined,
    modelValue: undefined,
    defaultPage: undefined,
    playing: undefined,
    defaultPlaying: undefined,
    interval: undefined,
    orientation: "horizontal",
    loop: undefined,
    skipSnaps: undefined,
    dragFree: undefined,
    drag: undefined,
    debug: undefined,
  },
);

const emit = defineEmits<{
  "update:page": [page: number];
  "update:modelValue": [page: number];
  pageChange: [page: number, details: ChangeDetails<CarouselPageChangeReason>];
  pageChangeComplete: [page: number];
  "update:playing": [playing: boolean];
  playingChange: [playing: boolean, details: ChangeDetails<CarouselPlayingChangeReason>];
}>();
</script>

<template>
  <CarouselPrimitive
    data-slot="carousel"
    :page="props.page"
    :model-value="props.modelValue"
    :default-page="props.defaultPage"
    :playing="props.playing"
    :default-playing="props.defaultPlaying"
    :interval="props.interval"
    :orientation="props.orientation"
    :align="props.align"
    :slides-per-page="props.slidesPerPage"
    :loop="props.loop"
    :skip-snaps="props.skipSnaps"
    :drag-free="props.dragFree"
    :drag="props.drag"
    :controller="props.controller"
    :debug="props.debug"
    :class="cn('relative', props.class)"
    @update:page="emit('update:page', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @page-change="(page, details) => emit('pageChange', page, details)"
    @page-change-complete="emit('pageChangeComplete', $event)"
    @update:playing="emit('update:playing', $event)"
    @playing-change="(playing, details) => emit('playingChange', playing, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </CarouselPrimitive>
</template>

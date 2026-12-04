<script setup lang="ts">
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../ui/registry/ui-sdk/ui-sdk-carousel";

const slides = [
  { id: 1, title: "Slide 1", subtitle: "Native CSS scroll-snap" },
  { id: 2, title: "Slide 2", subtitle: "Keyboard & pointer drag" },
  { id: 3, title: "Slide 3", subtitle: "Accessible slide indicators" },
  { id: 4, title: "Slide 4", subtitle: "Horizontal or vertical" },
  { id: 5, title: "Slide 5", subtitle: "Optional loop & autoplay" },
];
</script>

<template>
  <PreviewFrame class="min-h-80">
    <div class="w-full max-w-xs px-12">
      <Carousel aria-label="Featured slides" loop>
        <CarouselContent>
          <CarouselItem v-for="slide in slides" :key="slide.id">
            <div
              class="flex aspect-square flex-col items-center justify-center rounded-lg border bg-card p-6 text-center text-card-foreground shadow-xs"
            >
              <span class="text-3xl font-semibold">{{ slide.id }}</span>
              <span class="mt-2 text-sm text-muted-foreground">{{ slide.subtitle }}</span>
            </div>
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
        <CarouselIndicatorGroup>
          <CarouselIndicator v-for="slide in slides" :key="slide.id" :page="slide.id" />
        </CarouselIndicatorGroup>
      </Carousel>
    </div>
  </PreviewFrame>
</template>

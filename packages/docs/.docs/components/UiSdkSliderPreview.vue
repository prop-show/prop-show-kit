<script setup lang="ts">
import { shallowRef } from "vue";
import { Slider } from "../../../ui/registry/ui-sdk/ui-sdk-slider";

const volume = shallowRef(50);
const range = shallowRef<number[]>([25, 75]);
</script>

<template>
  <PreviewFrame>
    <div class="w-full max-w-sm space-y-5">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-sm">
          <span class="font-medium">Volume</span>
          <span class="text-muted-foreground tabular-nums">{{ volume }}%</span>
        </div>
        <Slider v-model="volume" :min="0" :max="100" :step="1" aria-label="Volume" />
      </div>

      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-sm">
          <span class="font-medium">Price range</span>
          <span class="text-muted-foreground tabular-nums">${{ range[0] }} – ${{ range[1] }}</span>
        </div>
        <Slider
          v-model="range"
          :min="0"
          :max="100"
          :step="5"
          :min-steps-between-thumbs="1"
          aria-label="Price range"
        />
      </div>
    </div>
  </PreviewFrame>
</template>

<script setup lang="ts">
import { shallowRef } from "vue";
import { Button } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import { Progress } from "../../../ui/registry/ui-sdk/ui-sdk-progress";

const progress = shallowRef<number | null>(66);
const presets: { label: string; value: number | null }[] = [
  { label: "0%", value: 0 },
  { label: "33%", value: 33 },
  { label: "66%", value: 66 },
  { label: "100%", value: 100 },
  { label: "Indeterminate", value: null },
];
</script>

<template>
  <PreviewFrame>
    <div class="w-full max-w-sm space-y-4">
      <div class="space-y-2">
        <div class="flex items-center justify-between text-sm">
          <span class="font-medium">Uploading assets</span>
          <span class="text-muted-foreground tabular-nums">
            {{ progress === null ? "Working..." : `${progress}%` }}
          </span>
        </div>
        <Progress :model-value="progress" aria-label="Uploading assets" />
      </div>
      <div class="flex flex-wrap gap-1.5">
        <Button
          v-for="preset in presets"
          :key="preset.label"
          :variant="progress === preset.value ? 'default' : 'outline'"
          size="xs"
          @click="progress = preset.value"
        >
          {{ preset.label }}
        </Button>
      </div>
    </div>
  </PreviewFrame>
</template>

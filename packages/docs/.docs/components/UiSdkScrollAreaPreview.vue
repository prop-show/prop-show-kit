<script setup lang="ts">
import { ScrollArea } from "../../../ui/registry/ui-sdk/ui-sdk-scroll-area";
import { Separator } from "../../../ui/registry/ui-sdk/ui-sdk-separator";

const tags = Array.from({ length: 24 }, (_, i) => `v1.2.0-beta.${24 - i}`);
</script>

<template>
  <PreviewFrame>
    <ScrollArea type="auto" class="h-60 w-56 rounded-md border">
      <div class="p-4">
        <div class="mb-4 text-sm leading-none font-medium">Tags</div>
        <template v-for="(tag, index) in tags" :key="tag">
          <div class="text-sm tabular-nums">{{ tag }}</div>
          <Separator v-if="index < tags.length - 1" class="my-2" />
        </template>
      </div>
    </ScrollArea>
  </PreviewFrame>
</template>

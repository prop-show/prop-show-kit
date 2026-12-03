<script setup lang="ts">
import { Separator } from "../../../ui/registry/ui-sdk/ui-sdk-separator";
</script>

<template>
  <PreviewFrame>
    <div class="w-full max-w-xs">
      <div class="space-y-1">
        <h4 class="text-sm leading-none font-medium">PropShow Kit</h4>
        <p class="text-sm text-muted-foreground">An add-on component registry for shadcn-vue.</p>
      </div>
      <Separator class="my-4" />
      <div class="flex h-5 items-center space-x-4 text-sm">
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div>
        <Separator orientation="vertical" />
        <div>Registry</div>
      </div>
    </div>
  </PreviewFrame>
</template>

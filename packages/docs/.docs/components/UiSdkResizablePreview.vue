<script setup lang="ts">
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../../../ui/registry/ui-sdk/ui-sdk-resizable";
</script>

<template>
  <PreviewFrame>
    <ResizablePanelGroup
      orientation="horizontal"
      class="min-h-48 w-full max-w-md rounded-lg border"
    >
      <ResizablePanel :default-size="35" :min-size="20">
        <div class="flex h-full items-center justify-center p-4">
          <span class="text-sm font-medium">Sidebar</span>
        </div>
      </ResizablePanel>
      <ResizableHandle with-handle />
      <ResizablePanel :default-size="65" :min-size="35">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel :default-size="40" :min-size="25">
            <div class="flex h-full items-center justify-center p-4">
              <span class="text-sm font-medium">Header</span>
            </div>
          </ResizablePanel>
          <ResizableHandle with-handle />
          <ResizablePanel :default-size="60" :min-size="25">
            <div class="flex h-full items-center justify-center p-4">
              <span class="text-sm font-medium">Content</span>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  </PreviewFrame>
</template>

<script setup lang="ts">
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "@lucide/vue";
import { shallowRef } from "vue";
import { ToggleGroup, ToggleGroupItem } from "../../../ui/registry/ui-sdk/ui-sdk-toggle-group";

const formatting = shallowRef<string[]>(["bold"]);
const alignment = shallowRef<string[]>(["center"]);
</script>

<template>
  <PreviewFrame>
    <div class="flex flex-col items-center gap-4">
      <ToggleGroup v-model="formatting" multiple variant="outline" aria-label="Text formatting">
        <ToggleGroupItem value="bold" aria-label="Toggle bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Toggle italic">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Toggle underline">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>

      <ToggleGroup
        v-model="alignment"
        variant="outline"
        size="sm"
        :spacing="1"
        aria-label="Text alignment"
      >
        <ToggleGroupItem value="left" aria-label="Align left">
          <AlignLeftIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Align center">
          <AlignCenterIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Align right">
          <AlignRightIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  </PreviewFrame>
</template>

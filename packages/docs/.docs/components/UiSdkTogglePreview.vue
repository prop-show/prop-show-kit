<script setup lang="ts">
import { BoldIcon, BookmarkIcon, ItalicIcon } from "@lucide/vue";
import { shallowRef } from "vue";
import { Toggle } from "../../../ui/registry/ui-sdk/ui-sdk-toggle";

const bookmarked = shallowRef(false);
</script>

<template>
  <PreviewFrame>
    <div class="flex flex-wrap items-center gap-3">
      <Toggle aria-label="Toggle bold" default-pressed>
        <BoldIcon />
      </Toggle>

      <Toggle variant="outline" aria-label="Toggle italic">
        <ItalicIcon />
        Italic
      </Toggle>

      <Toggle v-model="bookmarked" variant="outline" size="sm" aria-label="Toggle bookmark">
        <BookmarkIcon :class="bookmarked ? 'fill-current' : ''" />
        {{ bookmarked ? "Saved" : "Bookmark" }}
      </Toggle>
    </div>
  </PreviewFrame>
</template>

<script setup lang="ts">
import { ComboboxSeparator as ComboboxSeparatorPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxSeparatorPrimitive
    data-slot="combobox-separator"
    :class="cn('pointer-events-none -mx-1 my-1 h-px bg-border [&[hidden]]:hidden', props.class)"
  />
</template>

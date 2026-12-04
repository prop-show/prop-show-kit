<script setup lang="ts">
import { CommandShortcut as CommandShortcutPrimitive } from "@ui-sdk/vue/command";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  shortcut?: string;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CommandShortcutPrimitive
    data-slot="command-shortcut"
    :shortcut="props.shortcut"
    :class="cn('ms-auto text-xs tracking-widest text-muted-foreground', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default" #default="part"><slot v-bind="part" /></template>
  </CommandShortcutPrimitive>
</template>

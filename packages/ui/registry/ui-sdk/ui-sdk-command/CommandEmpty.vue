<script setup lang="ts">
import { CommandEmpty as CommandEmptyPrimitive } from "@ui-sdk/vue/command";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CommandEmptyPrimitive
    data-slot="command-empty"
    :class="
      cn('hidden py-6 text-center text-sm text-muted-foreground data-empty:block', props.class)
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </CommandEmptyPrimitive>
</template>

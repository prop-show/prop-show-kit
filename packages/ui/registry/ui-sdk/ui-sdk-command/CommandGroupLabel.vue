<script setup lang="ts">
import { CommandGroupLabel as CommandGroupLabelPrimitive } from "@ui-sdk/vue/command";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CommandGroupLabelPrimitive
    data-slot="command-group-heading"
    :class="cn('px-2 py-1.5 text-xs font-medium text-muted-foreground', props.class)"
  >
    <slot />
  </CommandGroupLabelPrimitive>
</template>

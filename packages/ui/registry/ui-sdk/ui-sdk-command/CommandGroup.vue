<script setup lang="ts">
import { CommandGroup as CommandGroupPrimitive } from "@ui-sdk/vue/command";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import CommandGroupLabel from "./CommandGroupLabel.vue";

const props = defineProps<{
  heading?: string;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CommandGroupPrimitive
    data-slot="command-group"
    :class="cn('overflow-hidden p-1 text-foreground [&[hidden]]:hidden', props.class)"
  >
    <CommandGroupLabel v-if="props.heading">{{ props.heading }}</CommandGroupLabel>
    <slot />
  </CommandGroupPrimitive>
</template>

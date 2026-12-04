<script setup lang="ts">
import { CommandSeparator as CommandSeparatorPrimitive } from "@ui-sdk/vue/command";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <CommandSeparatorPrimitive
    data-slot="command-separator"
    :class="cn('-mx-1 h-px bg-border [&[hidden]]:hidden', props.class)"
  />
</template>

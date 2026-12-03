<script setup lang="ts">
import { AvatarFallback as AvatarFallbackPrimitive } from "@ui-sdk/vue/avatar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  delay?: number;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <AvatarFallbackPrimitive
    data-slot="avatar-fallback"
    :delay="props.delay"
    :class="cn('bg-muted flex size-full items-center justify-center rounded-full', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </AvatarFallbackPrimitive>
</template>

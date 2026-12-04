<script setup lang="ts">
import { ToastDescription as ToastDescriptionPrimitive } from "@ui-sdk/vue/toast";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ToastDescriptionPrimitive
    data-slot="toast-description"
    :class="cn('text-xs leading-relaxed text-muted-foreground', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default" #default="part"><slot v-bind="part" /></template>
  </ToastDescriptionPrimitive>
</template>

<script setup lang="ts">
import { ToastTitle as ToastTitlePrimitive } from "@ui-sdk/vue/toast";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ToastTitlePrimitive
    data-slot="toast-title"
    :class="cn('text-sm leading-snug font-semibold', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default" #default="part"><slot v-bind="part" /></template>
  </ToastTitlePrimitive>
</template>

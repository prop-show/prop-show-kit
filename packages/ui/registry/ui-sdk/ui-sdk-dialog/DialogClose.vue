<script setup lang="ts">
import type { ActionDetails } from "@ui-sdk/core";
import { DialogClose as DialogClosePrimitive } from "@ui-sdk/vue/dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  value?: string;
  action?: (event: Event | undefined, details: ActionDetails) => unknown;
  onAction?: (event: Event | undefined, details: ActionDetails) => unknown;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <DialogClosePrimitive
    data-slot="dialog-close"
    :value="props.value"
    :action="props.action"
    :on-action="props.onAction"
    :class="cn(props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </DialogClosePrimitive>
</template>

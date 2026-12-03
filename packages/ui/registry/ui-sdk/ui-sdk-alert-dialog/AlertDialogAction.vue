<script setup lang="ts">
import type { ActionDetails } from "@ui-sdk/core";
import { AlertDialogClose as AlertDialogClosePrimitive } from "@ui-sdk/vue/alert-dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonVariants } from "../ui-sdk-button";

const props = withDefaults(
  defineProps<{
    value?: string;
    action?: (event: Event | undefined, details: ActionDetails) => unknown;
    onAction?: (event: Event | undefined, details: ActionDetails) => unknown;
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    variant: "default",
    size: "default",
  },
);
</script>

<template>
  <AlertDialogClosePrimitive
    data-slot="alert-dialog-action"
    :value="props.value"
    :action="props.action"
    :on-action="props.onAction"
    :class="cn(buttonVariants({ variant: props.variant, size: props.size }), props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </AlertDialogClosePrimitive>
</template>

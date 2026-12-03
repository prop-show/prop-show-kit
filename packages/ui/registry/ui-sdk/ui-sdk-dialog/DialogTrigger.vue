<script setup lang="ts">
import {
  DialogTrigger as DialogTriggerPrimitive,
  type AlertDialogController,
  type DialogController,
} from "@ui-sdk/vue/dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    disabled?: boolean;
    focusableWhenDisabled?: boolean;
    payload?: unknown;
    shortcut?: string;
    controller?: DialogController<any, any> | AlertDialogController<any, any>;
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
    focusableWhenDisabled: undefined,
    payload: undefined,
    shortcut: undefined,
    controller: undefined,
  },
);
</script>

<template>
  <DialogTriggerPrimitive
    data-slot="dialog-trigger"
    :disabled="props.disabled"
    :focusable-when-disabled="props.focusableWhenDisabled"
    :payload="props.payload"
    :shortcut="props.shortcut"
    :controller="props.controller"
    :class="cn(props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </DialogTriggerPrimitive>
</template>

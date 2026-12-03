<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  Tooltip as TooltipPrimitive,
  type TooltipController,
  type TooltipOpenChangeReason,
  type TooltipPayloadChangeReason,
} from "@ui-sdk/vue/tooltip";
import { inject } from "vue";
import { tooltipProviderContextKey } from "./index";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: boolean;
    defaultOpen?: boolean;
    delay?: number;
    closeDelay?: number;
    disabled?: boolean;
    toggleable?: boolean;
    closeOnPress?: boolean;
    type?: "label" | "description";
    shortcut?: string;
    controller?: TooltipController<any>;
    debug?: boolean;
    container?: Element | DocumentFragment | null;
  }>(),
  {
    open: undefined,
    modelValue: undefined,
    defaultOpen: undefined,
    delay: undefined,
    closeDelay: undefined,
    disabled: undefined,
    toggleable: undefined,
    closeOnPress: undefined,
    type: undefined,
    shortcut: undefined,
    controller: undefined,
    debug: undefined,
    container: undefined,
  },
);

const emit = defineEmits<{
  "update:open": [open: boolean];
  "update:modelValue": [open: boolean];
  openChange: [open: boolean, details: ChangeDetails<TooltipOpenChangeReason>];
  openChangeComplete: [open: boolean];
  payloadChange: [payload: unknown, details: ChangeDetails<TooltipPayloadChangeReason>];
}>();

const provider = inject(tooltipProviderContextKey, null);
</script>

<template>
  <TooltipPrimitive
    data-slot="tooltip"
    :open="props.open"
    :model-value="props.modelValue"
    :default-open="props.defaultOpen"
    :delay="props.delay ?? provider?.delay.value"
    :close-delay="props.closeDelay ?? provider?.closeDelay.value"
    :disabled="props.disabled ?? provider?.disabled.value"
    :toggleable="props.toggleable"
    :close-on-press="props.closeOnPress"
    :type="props.type"
    :shortcut="props.shortcut"
    :controller="props.controller"
    :debug="props.debug"
    :container="props.container"
    @update:open="emit('update:open', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @open-change="(open, details) => emit('openChange', open, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
    @payload-change="(payload, details) => emit('payloadChange', payload, details)"
  >
    <slot />
  </TooltipPrimitive>
</template>

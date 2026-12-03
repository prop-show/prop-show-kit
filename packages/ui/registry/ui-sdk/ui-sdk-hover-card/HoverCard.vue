<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  HoverCard as HoverCardPrimitive,
  type HoverCardController,
  type HoverCardOpenChangeReason,
  type HoverCardPayloadChangeReason,
} from "@ui-sdk/vue/hover-card";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: boolean;
    defaultOpen?: boolean;
    delay?: number;
    closeDelay?: number;
    disabled?: boolean;
    controller?: HoverCardController<any>;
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
    controller: undefined,
    debug: undefined,
    container: undefined,
  },
);

const emit = defineEmits<{
  "update:open": [open: boolean];
  "update:modelValue": [open: boolean];
  openChange: [open: boolean, details: ChangeDetails<HoverCardOpenChangeReason>];
  openChangeComplete: [open: boolean];
  payloadChange: [payload: unknown, details: ChangeDetails<HoverCardPayloadChangeReason>];
}>();
</script>

<template>
  <HoverCardPrimitive
    data-slot="hover-card"
    :open="props.open"
    :model-value="props.modelValue"
    :default-open="props.defaultOpen"
    :delay="props.delay"
    :close-delay="props.closeDelay"
    :disabled="props.disabled"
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
  </HoverCardPrimitive>
</template>

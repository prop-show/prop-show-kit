<script setup lang="ts">
import type { ChangeDetails, DismissAttemptDetails } from "@ui-sdk/core";
import {
  Popover as PopoverPrimitive,
  type PopoverController,
  type PopoverDismissReason,
  type PopoverOpenChangeReason,
  type PopoverPayloadChangeReason,
} from "@ui-sdk/vue/popover";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: boolean;
    defaultOpen?: boolean;
    modal?: boolean | "trap-focus";
    openOnHover?: boolean;
    delay?: number;
    closeDelay?: number;
    presentation?: "auto" | "popover" | "sheet";
    controller?: PopoverController<any>;
    dismissible?: boolean;
    debug?: boolean;
    container?: Element | DocumentFragment | null;
  }>(),
  {
    open: undefined,
    modelValue: undefined,
    defaultOpen: undefined,
    modal: undefined,
    openOnHover: undefined,
    delay: undefined,
    closeDelay: undefined,
    presentation: undefined,
    controller: undefined,
    dismissible: undefined,
    debug: undefined,
    container: undefined,
  },
);

const emit = defineEmits<{
  "update:open": [open: boolean];
  "update:modelValue": [open: boolean];
  openChange: [open: boolean, details: ChangeDetails<PopoverOpenChangeReason>];
  openChangeComplete: [open: boolean];
  dismissAttempt: [details: DismissAttemptDetails<PopoverDismissReason>];
  payloadChange: [payload: unknown, details: ChangeDetails<PopoverPayloadChangeReason>];
}>();
</script>

<template>
  <PopoverPrimitive
    data-slot="popover"
    :open="props.open"
    :model-value="props.modelValue"
    :default-open="props.defaultOpen"
    :modal="props.modal"
    :open-on-hover="props.openOnHover"
    :delay="props.delay"
    :close-delay="props.closeDelay"
    :presentation="props.presentation"
    :controller="props.controller"
    :dismissible="props.dismissible"
    :debug="props.debug"
    :container="props.container"
    @update:open="emit('update:open', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @open-change="(open, details) => emit('openChange', open, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
    @dismiss-attempt="emit('dismissAttempt', $event)"
    @payload-change="(payload, details) => emit('payloadChange', payload, details)"
  >
    <slot />
  </PopoverPrimitive>
</template>

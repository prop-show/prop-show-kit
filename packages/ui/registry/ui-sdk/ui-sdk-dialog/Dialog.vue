<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  Dialog as DialogPrimitive,
  type AlertDialogController,
  type DialogController,
  type DialogDismissAttemptDetails,
  type DialogOpenChangeReason,
  type DialogPayloadChangeReason,
} from "@ui-sdk/vue/dialog";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: boolean;
    defaultOpen?: boolean;
    modal?: boolean | "trap-focus";
    closeOnOutsidePress?: boolean;
    presentation?: "auto" | "dialog" | "sheet";
    controller?: DialogController<any, any> | AlertDialogController<any, any>;
    dismissible?: boolean;
    persistentElements?: (Element | string)[] | (() => Element[]);
    pendingAnnouncement?: string;
    debug?: boolean;
    container?: Element | DocumentFragment | null;
  }>(),
  {
    open: undefined,
    modelValue: undefined,
    defaultOpen: undefined,
    modal: undefined,
    closeOnOutsidePress: undefined,
    presentation: undefined,
    controller: undefined,
    dismissible: undefined,
    persistentElements: undefined,
    pendingAnnouncement: undefined,
    debug: undefined,
    container: undefined,
  },
);

const emit = defineEmits<{
  "update:open": [open: boolean];
  "update:modelValue": [open: boolean];
  openChange: [
    open: boolean,
    details: ChangeDetails<DialogOpenChangeReason> & { returnValue?: string },
  ];
  openChangeComplete: [open: boolean];
  payloadChange: [payload: unknown, details: ChangeDetails<DialogPayloadChangeReason>];
  dismissAttempt: [details: DialogDismissAttemptDetails];
}>();
</script>

<template>
  <DialogPrimitive
    data-slot="dialog"
    :open="props.open"
    :model-value="props.modelValue"
    :default-open="props.defaultOpen"
    :modal="props.modal"
    :close-on-outside-press="props.closeOnOutsidePress"
    :presentation="props.presentation"
    :controller="props.controller"
    :dismissible="props.dismissible"
    :persistent-elements="props.persistentElements"
    :pending-announcement="props.pendingAnnouncement"
    :debug="props.debug"
    :container="props.container"
    @update:open="emit('update:open', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @open-change="(open, details) => emit('openChange', open, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
    @payload-change="(payload, details) => emit('payloadChange', payload, details)"
    @dismiss-attempt="emit('dismissAttempt', $event)"
  >
    <slot />
  </DialogPrimitive>
</template>

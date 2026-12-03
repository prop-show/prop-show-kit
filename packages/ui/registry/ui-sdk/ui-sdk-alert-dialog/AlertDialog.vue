<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  AlertDialog as AlertDialogPrimitive,
  type AlertDialogController,
  type AlertDialogOpenChangeReason,
  type AlertDialogPayloadChangeReason,
} from "@ui-sdk/vue/alert-dialog";
import type { DialogController, DialogDismissAttemptDetails } from "@ui-sdk/vue/dialog";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: boolean;
    defaultOpen?: boolean;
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
    details: ChangeDetails<AlertDialogOpenChangeReason> & { returnValue?: string },
  ];
  openChangeComplete: [open: boolean];
  payloadChange: [payload: unknown, details: ChangeDetails<AlertDialogPayloadChangeReason>];
  dismissAttempt: [details: DialogDismissAttemptDetails];
}>();
</script>

<template>
  <AlertDialogPrimitive
    data-slot="alert-dialog"
    :open="props.open"
    :model-value="props.modelValue"
    :default-open="props.defaultOpen"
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
  </AlertDialogPrimitive>
</template>

<script setup lang="ts">
import type { ChangeDetails, DismissAttemptDetails } from "@ui-sdk/core";
import type {
  MenuActionDetails,
  MenuCheckedChangeDetails,
  MenuController,
  MenuData,
  MenuDismissReason,
  MenuOpenChangeReason,
  MenuPayloadChangeReason,
  MenuValueChangeDetails,
} from "@ui-sdk/core/menu";
import { Menu as MenuPrimitive } from "@ui-sdk/vue/menu";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: boolean;
    defaultOpen?: boolean;
    items?: MenuData;
    itemShortcuts?: boolean;
    loop?: boolean;
    delay?: number;
    presentation?: "auto" | "popover" | "sheet";
    modal?: boolean | "pointer";
    controller?: MenuController<any>;
    dismissible?: boolean;
    pendingAnnouncement?: string;
    debug?: boolean;
    container?: Element | DocumentFragment | null;
    onAction?: (value: string, details: MenuActionDetails) => unknown;
  }>(),
  {
    open: undefined,
    modelValue: undefined,
    defaultOpen: undefined,
    items: undefined,
    itemShortcuts: undefined,
    loop: undefined,
    delay: undefined,
    presentation: undefined,
    modal: undefined,
    controller: undefined,
    dismissible: undefined,
    pendingAnnouncement: undefined,
    debug: undefined,
    container: undefined,
    onAction: undefined,
  },
);

const emit = defineEmits<{
  "update:open": [open: boolean];
  "update:modelValue": [open: boolean];
  openChange: [open: boolean, details: ChangeDetails<MenuOpenChangeReason>];
  openChangeComplete: [open: boolean];
  dismissAttempt: [details: DismissAttemptDetails<MenuDismissReason>];
  payloadChange: [payload: unknown, details: ChangeDetails<MenuPayloadChangeReason>];
  checkedChange: [checked: boolean, details: MenuCheckedChangeDetails];
  valueChange: [value: string, details: MenuValueChangeDetails];
}>();
</script>

<template>
  <MenuPrimitive
    data-slot="dropdown-menu"
    :open="props.open"
    :model-value="props.modelValue"
    :default-open="props.defaultOpen"
    :items="props.items"
    :item-shortcuts="props.itemShortcuts"
    :loop="props.loop"
    :delay="props.delay"
    :presentation="props.presentation"
    :modal="props.modal"
    :controller="props.controller"
    :dismissible="props.dismissible"
    :pending-announcement="props.pendingAnnouncement"
    :debug="props.debug"
    :container="props.container"
    :on-action="props.onAction"
    @update:open="emit('update:open', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @open-change="(open, details) => emit('openChange', open, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
    @dismiss-attempt="emit('dismissAttempt', $event)"
    @payload-change="(payload, details) => emit('payloadChange', payload, details)"
    @checked-change="(checked, details) => emit('checkedChange', checked, details)"
    @value-change="(value, details) => emit('valueChange', value, details)"
  >
    <slot />
  </MenuPrimitive>
</template>

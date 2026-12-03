<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  Drawer as DrawerPrimitive,
  type DrawerController,
  type DrawerDismissAttemptDetails,
  type DrawerDriver,
  type DrawerOpenChangeReason,
  type DrawerPayloadChangeReason,
  type DrawerSide,
  type DrawerSnapPointChangeReason,
  type SheetPhysics,
  type SnapPoint,
} from "@ui-sdk/vue/drawer";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: boolean;
    defaultOpen?: boolean;
    modal?: boolean | "trap-focus";
    closeOnOutsidePress?: boolean;
    controller?: DrawerController<any, any>;
    dismissible?: boolean;
    persistentElements?: (Element | string)[] | (() => Element[]);
    pendingAnnouncement?: string;
    debug?: boolean;
    container?: Element | DocumentFragment | null;
    snapPoints?: SnapPoint[];
    snapPoint?: SnapPoint | null;
    defaultSnapPoint?: SnapPoint;
    side?: DrawerSide;
    modalAbove?: SnapPoint;
    driver?: DrawerDriver;
    expandOnScroll?: boolean;
    physics?: Partial<SheetPhysics>;
    themeColor?: boolean;
    preventEdgeSwipe?: boolean;
  }>(),
  {
    open: undefined,
    modelValue: undefined,
    defaultOpen: undefined,
    modal: undefined,
    closeOnOutsidePress: undefined,
    controller: undefined,
    dismissible: undefined,
    persistentElements: undefined,
    pendingAnnouncement: undefined,
    debug: undefined,
    container: undefined,
    snapPoints: undefined,
    snapPoint: undefined,
    defaultSnapPoint: undefined,
    side: undefined,
    modalAbove: undefined,
    driver: undefined,
    expandOnScroll: undefined,
    physics: undefined,
    themeColor: undefined,
    preventEdgeSwipe: undefined,
  },
);

const emit = defineEmits<{
  "update:open": [open: boolean];
  "update:modelValue": [open: boolean];
  openChange: [
    open: boolean,
    details: ChangeDetails<DrawerOpenChangeReason> & { returnValue?: string },
  ];
  openChangeComplete: [open: boolean];
  payloadChange: [payload: unknown, details: ChangeDetails<DrawerPayloadChangeReason>];
  dismissAttempt: [details: DrawerDismissAttemptDetails];
  "update:snapPoint": [snapPoint: SnapPoint];
  snapPointChange: [snapPoint: SnapPoint, details: ChangeDetails<DrawerSnapPointChangeReason>];
}>();
</script>

<template>
  <DrawerPrimitive
    data-slot="drawer"
    :open="props.open"
    :model-value="props.modelValue"
    :default-open="props.defaultOpen"
    :modal="props.modal"
    :close-on-outside-press="props.closeOnOutsidePress"
    :controller="props.controller"
    :dismissible="props.dismissible"
    :persistent-elements="props.persistentElements"
    :pending-announcement="props.pendingAnnouncement"
    :debug="props.debug"
    :container="props.container"
    :snap-points="props.snapPoints"
    :snap-point="props.snapPoint"
    :default-snap-point="props.defaultSnapPoint"
    :side="props.side"
    :modal-above="props.modalAbove"
    :driver="props.driver"
    :expand-on-scroll="props.expandOnScroll"
    :physics="props.physics"
    :theme-color="props.themeColor"
    :prevent-edge-swipe="props.preventEdgeSwipe"
    @update:open="emit('update:open', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @open-change="(open, details) => emit('openChange', open, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
    @payload-change="(payload, details) => emit('payloadChange', payload, details)"
    @dismiss-attempt="emit('dismissAttempt', $event)"
    @update:snap-point="emit('update:snapPoint', $event)"
    @snap-point-change="(snapPoint, details) => emit('snapPointChange', snapPoint, details)"
  >
    <slot />
  </DrawerPrimitive>
</template>

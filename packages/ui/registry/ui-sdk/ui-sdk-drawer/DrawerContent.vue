<script setup lang="ts">
import type { DialogFinalFocus, DialogInitialFocus } from "@ui-sdk/core/dialog";
import {
  DrawerContent as DrawerContentPrimitive,
  DrawerHandle as DrawerHandlePrimitive,
} from "@ui-sdk/vue/drawer";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import DrawerOverlay from "./DrawerOverlay.vue";

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<{
    initialFocus?: DialogInitialFocus;
    finalFocus?: DialogFinalFocus;
    keepMounted?: boolean;
    container?: Element | DocumentFragment | null;
    showHandle?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    keepMounted: undefined,
    showHandle: true,
  },
);
</script>

<template>
  <DrawerOverlay />
  <DrawerContentPrimitive
    v-bind="$attrs"
    data-slot="drawer-content"
    :initial-focus="props.initialFocus"
    :final-focus="props.finalFocus"
    :keep-mounted="props.keepMounted"
    :container="props.container"
    :class="
      cn(
        'group/drawer-content relative flex h-auto flex-col bg-background text-foreground shadow-lg outline-none data-[side=bottom]:max-h-[85dvh] data-[side=bottom]:w-full data-[side=bottom]:rounded-t-lg data-[side=bottom]:border-t data-[side=top]:max-h-[85dvh] data-[side=top]:w-full data-[side=top]:rounded-b-lg data-[side=top]:border-b data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:sm:max-w-sm data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:sm:max-w-sm after:pointer-events-none after:absolute after:bg-inherit after:content-[\'\'] data-[side=bottom]:after:inset-x-0 data-[side=bottom]:after:top-full data-[side=bottom]:after:h-24 data-[side=top]:after:inset-x-0 data-[side=top]:after:bottom-full data-[side=top]:after:h-24 data-[side=left]:after:inset-y-0 data-[side=left]:after:right-full data-[side=left]:after:w-24 data-[side=right]:after:inset-y-0 data-[side=right]:after:left-full data-[side=right]:after:w-24 [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part">
      <DrawerHandlePrimitive
        v-if="props.showHandle"
        data-slot="drawer-handle"
        aria-label="Resize drawer"
        class="mx-auto mt-4 hidden h-2 w-[100px] shrink-0 cursor-grab rounded-full bg-muted active:cursor-grabbing group-data-[side=bottom]/drawer-content:block"
      />
      <slot v-bind="part" />
    </template>
  </DrawerContentPrimitive>
</template>

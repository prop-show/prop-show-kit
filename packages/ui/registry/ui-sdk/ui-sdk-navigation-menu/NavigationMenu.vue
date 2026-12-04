<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import type {
  NavigationMenuController,
  NavigationMenuOrientation,
  NavigationMenuValueChangeReason,
} from "@ui-sdk/core/navigation-menu";
import { NavigationMenu as NavigationMenuPrimitive } from "@ui-sdk/vue/navigation-menu";
import { computed, type HTMLAttributes, provide } from "vue";
import { cn } from "@/lib/utils";
import { NAVIGATION_MENU_VIEWPORT_KEY } from "./context";
import NavigationMenuViewport from "./NavigationMenuViewport.vue";

const props = withDefaults(
  defineProps<{
    value?: string | null;
    modelValue?: string | null;
    defaultValue?: string | null;
    delay?: number;
    closeDelay?: number;
    openOnHover?: boolean;
    closeOnSelect?: boolean;
    orientation?: NavigationMenuOrientation;
    controller?: NavigationMenuController;
    debug?: boolean;
    container?: Element | DocumentFragment | null;
    viewport?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    modelValue: undefined,
    defaultValue: undefined,
    delay: undefined,
    closeDelay: undefined,
    openOnHover: undefined,
    closeOnSelect: undefined,
    orientation: undefined,
    controller: undefined,
    debug: undefined,
    container: undefined,
    viewport: true,
  },
);

const emit = defineEmits<{
  "update:value": [value: string | null];
  "update:modelValue": [value: string | null];
  valueChange: [value: string | null, details: ChangeDetails<NavigationMenuValueChangeReason>];
  openChangeComplete: [open: boolean];
}>();

provide(
  NAVIGATION_MENU_VIEWPORT_KEY,
  computed(() => props.viewport),
);
</script>

<template>
  <NavigationMenuPrimitive
    data-slot="navigation-menu"
    :data-viewport="props.viewport"
    :value="props.value"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :delay="props.delay"
    :close-delay="props.closeDelay"
    :open-on-hover="props.openOnHover"
    :close-on-select="props.closeOnSelect"
    :orientation="props.orientation"
    :controller="props.controller"
    :debug="props.debug"
    :container="props.container"
    :class="
      cn(
        'group/navigation-menu relative flex max-w-max flex-1 items-center justify-center',
        props.class,
      )
    "
    @update:value="emit('update:value', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @value-change="(value, details) => emit('valueChange', value, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
  >
    <slot />
    <NavigationMenuViewport v-if="props.viewport" />
  </NavigationMenuPrimitive>
</template>

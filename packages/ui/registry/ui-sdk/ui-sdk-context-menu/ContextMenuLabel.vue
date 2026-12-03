<script setup lang="ts">
import { MenuGroupLabel as MenuGroupLabelPrimitive } from "@ui-sdk/vue/menu";
import { type HTMLAttributes, inject } from "vue";
import { cn } from "@/lib/utils";
import { CONTEXT_MENU_GROUP_KEY } from "./context";

const props = withDefaults(
  defineProps<{
    inset?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    inset: false,
  },
);

const inGroup = inject(CONTEXT_MENU_GROUP_KEY, false);
</script>

<template>
  <MenuGroupLabelPrimitive
    v-if="inGroup"
    data-slot="context-menu-label"
    :data-inset="props.inset ? '' : undefined"
    :class="cn('px-2 py-1.5 text-sm font-medium text-foreground data-inset:pl-8', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </MenuGroupLabelPrimitive>
  <div
    v-else
    data-slot="context-menu-label"
    :data-inset="props.inset ? '' : undefined"
    :class="cn('px-2 py-1.5 text-sm font-medium text-foreground data-inset:pl-8', props.class)"
  >
    <slot />
  </div>
</template>

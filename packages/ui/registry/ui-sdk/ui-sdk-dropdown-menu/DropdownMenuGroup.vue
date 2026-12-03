<script setup lang="ts">
import { MenuGroup as MenuGroupPrimitive } from "@ui-sdk/vue/menu";
import { type HTMLAttributes, provide } from "vue";
import { cn } from "@/lib/utils";
import { DROPDOWN_MENU_GROUP_KEY } from "./context";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();

provide(DROPDOWN_MENU_GROUP_KEY, true);
</script>

<template>
  <MenuGroupPrimitive data-slot="dropdown-menu-group" :class="cn(props.class)">
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </MenuGroupPrimitive>
</template>

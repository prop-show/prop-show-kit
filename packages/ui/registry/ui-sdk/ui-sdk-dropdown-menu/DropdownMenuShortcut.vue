<script setup lang="ts">
import { MenuShortcut as MenuShortcutPrimitive } from "@ui-sdk/vue/menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <MenuShortcutPrimitive
    data-slot="dropdown-menu-shortcut"
    :class="cn('ml-auto text-xs tracking-widest text-muted-foreground', props.class)"
  >
    <slot />
  </MenuShortcutPrimitive>
</template>

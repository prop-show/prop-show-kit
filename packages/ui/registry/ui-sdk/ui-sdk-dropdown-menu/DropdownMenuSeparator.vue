<script setup lang="ts">
import { MenuSeparator as MenuSeparatorPrimitive } from "@ui-sdk/vue/menu";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <MenuSeparatorPrimitive
    data-slot="dropdown-menu-separator"
    :class="cn('-mx-1 my-1 h-px bg-border', props.class)"
  />
</template>

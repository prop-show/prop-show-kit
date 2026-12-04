<script setup lang="ts">
import { ComboboxGroup as ComboboxGroupPrimitive } from "@ui-sdk/vue/combobox";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import ComboboxGroupLabel from "./ComboboxGroupLabel.vue";

const props = defineProps<{
  heading?: string;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <ComboboxGroupPrimitive
    data-slot="combobox-group"
    :class="cn('overflow-hidden text-foreground [&[hidden]]:hidden', props.class)"
  >
    <ComboboxGroupLabel v-if="props.heading">{{ props.heading }}</ComboboxGroupLabel>
    <slot />
  </ComboboxGroupPrimitive>
</template>

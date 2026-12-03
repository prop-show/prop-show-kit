<script setup lang="ts">
import { DialogTitle as DialogTitlePrimitive } from "@ui-sdk/vue/dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <DialogTitlePrimitive
    data-slot="dialog-title"
    :class="cn('text-lg leading-none font-semibold', props.class)"
  >
    <slot />
  </DialogTitlePrimitive>
</template>

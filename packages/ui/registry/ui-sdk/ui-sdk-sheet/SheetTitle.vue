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
    data-slot="sheet-title"
    :class="cn('font-semibold text-foreground', props.class)"
  >
    <slot />
  </DialogTitlePrimitive>
</template>

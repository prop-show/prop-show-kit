<script setup lang="ts">
import { DialogDescription as DialogDescriptionPrimitive } from "@ui-sdk/vue/dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <DialogDescriptionPrimitive
    data-slot="dialog-description"
    :class="cn('text-sm text-muted-foreground', props.class)"
  >
    <slot />
  </DialogDescriptionPrimitive>
</template>

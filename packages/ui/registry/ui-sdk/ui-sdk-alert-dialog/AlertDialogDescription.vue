<script setup lang="ts">
import { AlertDialogDescription as AlertDialogDescriptionPrimitive } from "@ui-sdk/vue/alert-dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <AlertDialogDescriptionPrimitive
    data-slot="alert-dialog-description"
    :class="cn('text-sm text-muted-foreground', props.class)"
  >
    <slot />
  </AlertDialogDescriptionPrimitive>
</template>

<script setup lang="ts">
import { AlertDialogTitle as AlertDialogTitlePrimitive } from "@ui-sdk/vue/alert-dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <AlertDialogTitlePrimitive
    data-slot="alert-dialog-title"
    :class="cn('text-lg font-semibold', props.class)"
  >
    <slot />
  </AlertDialogTitlePrimitive>
</template>

<script setup lang="ts">
import { AvatarImage as AvatarImagePrimitive } from "@ui-sdk/vue/avatar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <AvatarImagePrimitive
    data-slot="avatar-image"
    :class="cn('aspect-square size-full object-cover', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
  </AvatarImagePrimitive>
</template>

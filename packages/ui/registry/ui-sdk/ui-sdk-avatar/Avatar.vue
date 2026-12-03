<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import {
  Avatar as AvatarPrimitive,
  type AvatarLoadingStatus,
  type AvatarLoadingStatusChangeReason,
} from "@ui-sdk/vue/avatar";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();

const emit = defineEmits<{
  loadingStatusChange: [
    status: AvatarLoadingStatus,
    details: ChangeDetails<AvatarLoadingStatusChangeReason>,
  ];
}>();
</script>

<template>
  <AvatarPrimitive
    data-slot="avatar"
    :class="cn('relative flex size-8 shrink-0 overflow-hidden rounded-full', props.class)"
    @loading-status-change="(status, details) => emit('loadingStatusChange', status, details)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </AvatarPrimitive>
</template>

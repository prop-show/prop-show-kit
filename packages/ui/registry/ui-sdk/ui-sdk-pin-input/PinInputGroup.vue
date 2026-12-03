<script setup lang="ts">
import { OTPInputGroup } from "@ui-sdk/vue/otp-input";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <OTPInputGroup data-slot="pin-input-group" :class="cn('flex items-center', props.class)">
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </OTPInputGroup>
</template>

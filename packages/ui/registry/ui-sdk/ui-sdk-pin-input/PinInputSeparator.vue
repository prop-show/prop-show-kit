<script setup lang="ts">
import { MinusIcon } from "@lucide/vue";
import { OTPInputSeparator } from "@ui-sdk/vue/otp-input";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <OTPInputSeparator
    data-slot="pin-input-separator"
    :class="cn('text-muted-foreground flex items-center justify-center', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot>
      <MinusIcon aria-hidden="true" class="size-4" />
    </slot>
  </OTPInputSeparator>
</template>

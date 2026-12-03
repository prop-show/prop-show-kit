<script setup lang="ts">
import { OTPInputSlot } from "@ui-sdk/vue/otp-input";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  index: number;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <OTPInputSlot
    data-slot="pin-input-slot"
    :index="props.index"
    :class="
      cn(
        'border-input dark:bg-input/30 data-active:border-ring data-active:ring-ring/50 group-has-[[aria-invalid=true]]/pin-input:border-destructive group-has-[[aria-invalid=true]]/pin-input:data-active:border-destructive group-has-[[aria-invalid=true]]/pin-input:data-active:ring-destructive/20 dark:group-has-[[aria-invalid=true]]/pin-input:data-active:ring-destructive/40 relative flex size-9 items-center justify-center border-y border-r text-sm tabular-nums shadow-xs outline-none motion-safe:transition-all first:rounded-l-md first:border-l last:rounded-r-md data-active:z-10 data-active:ring-3 data-disabled:cursor-not-allowed data-disabled:opacity-50',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="{ state }">
      <slot :state="state">
        {{ state.char }}
        <div
          v-if="state.hasFakeCaret"
          class="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div class="bg-foreground h-4 w-px motion-safe:animate-pulse" />
        </div>
      </slot>
    </template>
  </OTPInputSlot>
</template>

<script setup lang="ts">
import { computed, provide } from "vue";
import { tooltipProviderContextKey } from "./index";

const props = withDefaults(
  defineProps<{
    delay?: number;
    closeDelay?: number;
    disabled?: boolean;
  }>(),
  {
    delay: undefined,
    closeDelay: undefined,
    disabled: undefined,
  },
);

provide(tooltipProviderContextKey, {
  delay: computed(() => props.delay),
  closeDelay: computed(() => props.closeDelay),
  disabled: computed(() => props.disabled),
});
</script>

<template>
  <slot />
</template>

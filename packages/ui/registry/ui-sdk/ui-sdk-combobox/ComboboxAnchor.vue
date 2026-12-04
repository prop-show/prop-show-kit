<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <div
    data-slot="combobox-anchor"
    :class="
      cn(
        'relative flex w-full items-center has-[[data-slot=combobox-clear]]:[&_input]:pe-8 has-[[data-slot=combobox-clear]]:has-[[data-slot=combobox-trigger]]:[&_input]:pe-14 has-[[data-slot=combobox-trigger]]:[&_input]:pe-8',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { SearchIcon } from "@lucide/vue";
import { CommandInput as CommandInputPrimitive } from "@ui-sdk/vue/command";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

defineOptions({
  inheritAttrs: false,
});

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <div data-slot="command-input-wrapper" class="flex h-9 items-center gap-2 border-b px-3">
    <SearchIcon aria-hidden="true" class="size-4 shrink-0 opacity-50" />
    <CommandInputPrimitive
      aria-label="Search commands"
      v-bind="$attrs"
      data-slot="command-input"
      :class="
        cn(
          'flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50',
          props.class,
        )
      "
    />
  </div>
</template>

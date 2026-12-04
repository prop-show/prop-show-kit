<script setup lang="ts">
import { CommandItem as CommandItemPrimitive } from "@ui-sdk/vue/command";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value?: string;
    label?: string;
    keywords?: string[];
    disabled?: boolean;
    shortcut?: string;
    page?: string;
    index?: number;
    onSelect?: (event: Event) => unknown;
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
  },
);
</script>

<template>
  <CommandItemPrimitive
    data-slot="command-item"
    :value="props.value"
    :label="props.label"
    :keywords="props.keywords"
    :disabled="props.disabled"
    :shortcut="props.shortcut"
    :page="props.page"
    :index="props.index"
    :on-select="props.onSelect"
    :class="
      cn(
        'relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground data-pending:opacity-70 [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-inherit [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 [&_svg:not([class*=text-])]:text-muted-foreground [&[hidden]]:hidden',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </CommandItemPrimitive>
</template>

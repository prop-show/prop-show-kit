<script setup lang="ts">
import { MenuItem as MenuItemPrimitive } from "@ui-sdk/vue/menu";
import { computed, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    value?: string;
    label?: string;
    disabled?: boolean;
    shortcut?: string;
    closeOnSelect?: boolean;
    destructive?: boolean;
    inset?: boolean;
    variant?: "default" | "destructive";
    onSelect?: (event: Event) => unknown;
    class?: HTMLAttributes["class"];
  }>(),
  {
    value: undefined,
    label: undefined,
    disabled: undefined,
    shortcut: undefined,
    closeOnSelect: undefined,
    destructive: undefined,
    inset: false,
    variant: "default",
    onSelect: undefined,
  },
);

const isDestructive = computed(() => props.destructive || props.variant === "destructive");
</script>

<template>
  <MenuItemPrimitive
    data-slot="dropdown-menu-item"
    :data-inset="props.inset ? '' : undefined"
    :data-variant="isDestructive ? 'destructive' : props.variant"
    :value="props.value"
    :label="props.label"
    :disabled="props.disabled"
    :shortcut="props.shortcut"
    :close-on-select="props.closeOnSelect"
    :destructive="isDestructive || undefined"
    :on-select="props.onSelect"
    :class="
      cn(
        'relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 dark:data-[variant=destructive]:data-highlighted:bg-destructive/20 data-[variant=destructive]:*:[svg]:!text-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 [&_svg:not([class*=text-])]:text-muted-foreground',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </MenuItemPrimitive>
</template>

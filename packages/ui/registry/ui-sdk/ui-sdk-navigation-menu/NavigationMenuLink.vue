<script setup lang="ts">
import { NavigationMenuLink as NavigationMenuLinkPrimitive } from "@ui-sdk/vue/navigation-menu";
import { computed, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    current?: boolean;
    active?: boolean;
    closeOnSelect?: boolean;
    class?: HTMLAttributes["class"];
  }>(),
  {
    current: undefined,
    active: undefined,
    closeOnSelect: undefined,
  },
);

const isCurrent = computed(() => props.current ?? props.active);
</script>

<template>
  <NavigationMenuLinkPrimitive
    data-slot="navigation-menu-link"
    :current="isCurrent"
    :close-on-select="props.closeOnSelect"
    :class="
      cn(
        'flex flex-col gap-1 rounded-sm p-2 text-sm text-foreground no-underline transition-all outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 data-current:bg-accent/50 data-current:text-accent-foreground data-current:hover:bg-accent data-current:focus:bg-accent [&_svg:not([class*=size-])]:size-4 [&_svg:not([class*=text-])]:text-muted-foreground',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template #default="part"><slot v-bind="part" /></template>
  </NavigationMenuLinkPrimitive>
</template>

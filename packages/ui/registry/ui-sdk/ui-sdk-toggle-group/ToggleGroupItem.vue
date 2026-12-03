<script setup lang="ts">
import { Toggle as TogglePrimitive } from "@ui-sdk/vue/toggle";
import { computed, inject, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import { toggleVariants, type ToggleVariants } from "../ui-sdk-toggle";
import { toggleGroupContextKey } from "./index";

const props = withDefaults(
  defineProps<{
    value: string;
    disabled?: boolean;
    focusableWhenDisabled?: boolean;
    variant?: ToggleVariants["variant"];
    size?: ToggleVariants["size"];
    class?: HTMLAttributes["class"];
  }>(),
  {
    disabled: undefined,
    focusableWhenDisabled: undefined,
  },
);

const context = inject(toggleGroupContextKey, null);
const resolvedVariant = computed(() => props.variant ?? context?.variant.value ?? "default");
const resolvedSize = computed(() => props.size ?? context?.size.value ?? "default");
const resolvedSpacing = computed(() => context?.spacing.value ?? 0);
</script>

<template>
  <TogglePrimitive
    data-slot="toggle-group-item"
    :data-variant="resolvedVariant"
    :data-size="resolvedSize"
    :data-spacing="resolvedSpacing"
    :value="props.value"
    :disabled="props.disabled"
    :focusable-when-disabled="props.focusableWhenDisabled"
    :class="
      cn(
        toggleVariants({ variant: resolvedVariant, size: resolvedSize }),
        'w-auto min-w-0 shrink-0 px-3 focus:z-10 focus-visible:z-10 data-[spacing=0]:rounded-none data-[spacing=0]:shadow-none data-[spacing=0]:first:rounded-l-md data-[spacing=0]:last:rounded-r-md data-[spacing=0]:data-[variant=outline]:border-l-0 data-[spacing=0]:data-[variant=outline]:first:border-l',
        props.class,
      )
    "
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <slot />
  </TogglePrimitive>
</template>

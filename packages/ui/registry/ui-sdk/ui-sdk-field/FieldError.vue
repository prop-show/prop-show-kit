<script setup lang="ts">
import { FieldError as FieldErrorPrimitive, type ValidityKey } from "@ui-sdk/vue/field";
import { computed, type HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    match?: boolean | ValidityKey;
    errors?: Array<string | { message?: string } | undefined>;
    class?: HTMLAttributes["class"];
  }>(),
  {
    match: undefined,
    errors: undefined,
  },
);

const messages = computed(() => {
  if (!props.errors?.length) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const error of props.errors) {
    const message = typeof error === "string" ? error : error?.message;
    if (message && !seen.has(message)) {
      seen.add(message);
      result.push(message);
    }
  }
  return result;
});

const effectiveMatch = computed(() => {
  if (props.match !== undefined) return props.match;
  if (props.errors !== undefined) return messages.value.length > 0;
  return undefined;
});
</script>

<template>
  <FieldErrorPrimitive
    data-slot="field-error"
    :match="effectiveMatch"
    :class="cn('text-destructive text-sm font-normal', props.class)"
  >
    <template v-if="$slots.render" #render="part"><slot name="render" v-bind="part" /></template>
    <template v-if="$slots.default || messages.length" #default="slotProps">
      <slot v-bind="slotProps">
        <template v-if="messages.length === 1">{{ messages[0] }}</template>
        <ul v-else-if="messages.length > 1" class="ml-4 flex list-disc flex-col gap-1">
          <li v-for="message in messages" :key="message">{{ message }}</li>
        </ul>
      </slot>
    </template>
  </FieldErrorPrimitive>
</template>

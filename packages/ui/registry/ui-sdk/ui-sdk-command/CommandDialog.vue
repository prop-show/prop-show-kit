<script setup lang="ts">
import type { ChangeDetails } from "@ui-sdk/core";
import type { CommandActionDetails, CommandController } from "@ui-sdk/vue/command";
import type { DialogOpenChangeReason } from "@ui-sdk/vue/dialog";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui-sdk-dialog";
import Command from "./Command.vue";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    modelValue?: boolean;
    defaultOpen?: boolean;
    title?: string;
    description?: string;
    showCloseButton?: boolean;
    onAction?: (value: string, details: CommandActionDetails) => unknown;
    controller?: CommandController;
    class?: HTMLAttributes["class"];
  }>(),
  {
    open: undefined,
    modelValue: undefined,
    defaultOpen: undefined,
    title: "Command Palette",
    description: "Search for a command to run...",
    showCloseButton: true,
  },
);

const emit = defineEmits<{
  "update:open": [open: boolean];
  "update:modelValue": [open: boolean];
  openChange: [
    open: boolean,
    details: ChangeDetails<DialogOpenChangeReason> & { returnValue?: string },
  ];
  openChangeComplete: [open: boolean];
}>();
</script>

<template>
  <Dialog
    :open="props.open"
    :model-value="props.modelValue"
    :default-open="props.defaultOpen"
    @update:open="emit('update:open', $event)"
    @update:model-value="emit('update:modelValue', $event)"
    @open-change="(open, details) => emit('openChange', open, details)"
    @open-change-complete="emit('openChangeComplete', $event)"
  >
    <DialogContent
      :show-close-button="props.showCloseButton"
      :class="cn('overflow-hidden p-0', props.class)"
    >
      <DialogHeader class="sr-only">
        <DialogTitle>{{ props.title }}</DialogTitle>
        <DialogDescription>{{ props.description }}</DialogDescription>
      </DialogHeader>
      <Command
        :on-action="props.onAction"
        :controller="props.controller"
        class="**:data-[slot=command-input-wrapper]:h-12 [&_[data-slot=command-group]]:px-2 [&_[data-slot=command-group]:not([hidden])_~[data-slot=command-group]]:pt-0 [&_[data-slot=command-group-heading]]:px-2 [&_[data-slot=command-group-heading]]:font-medium [&_[data-slot=command-group-heading]]:text-muted-foreground [&_[data-slot=command-input]]:h-12 [&_[data-slot=command-input-wrapper]_svg]:h-5 [&_[data-slot=command-input-wrapper]_svg]:w-5 [&_[data-slot=command-item]]:px-2 [&_[data-slot=command-item]]:py-3 [&_[data-slot=command-item]_svg]:h-5 [&_[data-slot=command-item]_svg]:w-5"
      >
        <slot />
      </Command>
    </DialogContent>
  </Dialog>
</template>

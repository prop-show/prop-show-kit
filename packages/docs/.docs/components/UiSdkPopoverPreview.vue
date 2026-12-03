<script setup lang="ts">
import { shallowRef, useId } from "vue";
import { buttonVariants } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import { Input } from "../../../ui/registry/ui-sdk/ui-sdk-input";
import { Label } from "../../../ui/registry/ui-sdk/ui-sdk-label";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-popover";

const baseId = useId();
const width = shallowRef("100%");
const maxWidth = shallowRef("300px");
const height = shallowRef("25px");
const maxHeight = shallowRef("none");
</script>

<template>
  <PreviewFrame>
    <Popover>
      <PopoverTrigger :class="buttonVariants({ variant: 'outline' })">Open popover</PopoverTrigger>
      <PopoverContent class="w-80">
        <div class="grid gap-4">
          <div class="space-y-1.5">
            <PopoverTitle class="text-sm leading-none font-medium">Dimensions</PopoverTitle>
            <PopoverDescription class="text-sm text-muted-foreground">
              Set the dimensions for the layer.
            </PopoverDescription>
          </div>
          <div class="grid gap-2">
            <div class="grid grid-cols-3 items-center gap-4">
              <Label :for="`${baseId}-width`">Width</Label>
              <Input :id="`${baseId}-width`" v-model="width" class="col-span-2 h-8" />
            </div>
            <div class="grid grid-cols-3 items-center gap-4">
              <Label :for="`${baseId}-max-width`">Max. width</Label>
              <Input :id="`${baseId}-max-width`" v-model="maxWidth" class="col-span-2 h-8" />
            </div>
            <div class="grid grid-cols-3 items-center gap-4">
              <Label :for="`${baseId}-height`">Height</Label>
              <Input :id="`${baseId}-height`" v-model="height" class="col-span-2 h-8" />
            </div>
            <div class="grid grid-cols-3 items-center gap-4">
              <Label :for="`${baseId}-max-height`">Max. height</Label>
              <Input :id="`${baseId}-max-height`" v-model="maxHeight" class="col-span-2 h-8" />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  </PreviewFrame>
</template>

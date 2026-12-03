<script setup lang="ts">
import { shallowRef, useId } from "vue";
import { buttonVariants } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import { Input } from "../../../ui/registry/ui-sdk/ui-sdk-input";
import { Label } from "../../../ui/registry/ui-sdk/ui-sdk-label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-sheet";

const sides = ["top", "right", "bottom", "left"] as const;
const baseId = useId();
const name = shallowRef("Pedro Duarte");
const username = shallowRef("@peduarte");
</script>

<template>
  <PreviewFrame>
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Sheet v-for="side in sides" :key="side">
        <SheetTrigger :class="buttonVariants({ variant: 'outline' })" class="capitalize">
          {{ side }}
        </SheetTrigger>
        <SheetContent :side="side">
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>
              Make changes to your profile here. Click save when you're done.
            </SheetDescription>
          </SheetHeader>
          <div class="grid flex-1 auto-rows-min gap-4 px-4">
            <div class="grid gap-2">
              <Label :for="`${baseId}-${side}-name`">Name</Label>
              <Input :id="`${baseId}-${side}-name`" v-model="name" />
            </div>
            <div class="grid gap-2">
              <Label :for="`${baseId}-${side}-username`">Username</Label>
              <Input :id="`${baseId}-${side}-username`" v-model="username" />
            </div>
          </div>
          <SheetFooter>
            <SheetClose :class="buttonVariants()">Save changes</SheetClose>
            <SheetClose :class="buttonVariants({ variant: 'outline' })">Close</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  </PreviewFrame>
</template>

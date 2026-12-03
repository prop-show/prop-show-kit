<script setup lang="ts">
import { shallowRef, useId } from "vue";
import { buttonVariants } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-dialog";
import { Input } from "../../../ui/registry/ui-sdk/ui-sdk-input";
import { Label } from "../../../ui/registry/ui-sdk/ui-sdk-label";

const baseId = useId();
const name = shallowRef("Pedro Duarte");
const username = shallowRef("@peduarte");
const savedMessage = shallowRef("");

async function saveProfile() {
  await new Promise((resolve) => setTimeout(resolve, 400));
  savedMessage.value = `Saved ${name.value} (${username.value})`;
}
</script>

<template>
  <PreviewFrame>
    <div class="grid justify-items-center gap-3">
      <Dialog>
        <DialogTrigger :class="buttonVariants({ variant: 'outline' })">Edit Profile</DialogTrigger>
        <DialogContent class="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div class="grid gap-4">
            <div class="grid gap-2">
              <Label :for="`${baseId}-name`">Name</Label>
              <Input :id="`${baseId}-name`" v-model="name" />
            </div>
            <div class="grid gap-2">
              <Label :for="`${baseId}-username`">Username</Label>
              <Input :id="`${baseId}-username`" v-model="username" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose :class="buttonVariants({ variant: 'outline' })">Cancel</DialogClose>
            <DialogClose
              v-slot="{ state }"
              value="save"
              :action="saveProfile"
              :class="buttonVariants()"
            >
              {{ state.pending ? "Saving…" : "Save changes" }}
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p v-if="savedMessage" role="status" class="text-sm text-muted-foreground">
        {{ savedMessage }}
      </p>
    </div>
  </PreviewFrame>
</template>

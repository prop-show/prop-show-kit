<script setup lang="ts">
import { shallowRef } from "vue";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-alert-dialog";
import { buttonVariants } from "../../../ui/registry/ui-sdk/ui-sdk-button";

const result = shallowRef("");

async function confirmDelete() {
  await new Promise((resolve) => setTimeout(resolve, 400));
  result.value = "Account deleted.";
}
</script>

<template>
  <PreviewFrame>
    <div class="grid justify-items-center gap-3">
      <AlertDialog>
        <AlertDialogTrigger :class="buttonVariants({ variant: 'outline' })">
          Show Dialog
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your account and remove
              your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel value="cancel" @click="result = 'Cancelled.'">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction v-slot="{ state }" value="continue" :action="confirmDelete">
              {{ state.pending ? "Deleting…" : "Continue" }}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p v-if="result" role="status" class="text-sm text-muted-foreground">
        {{ result }}
      </p>
    </div>
  </PreviewFrame>
</template>

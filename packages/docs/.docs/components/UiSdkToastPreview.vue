<script setup lang="ts">
import { Button } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import { createToaster, Toaster } from "../../../ui/registry/ui-sdk/ui-sdk-toast";

const demoToast = createToaster();

function triggerDefault() {
  demoToast({
    title: "Event has been created",
    description: "Friday, December 4, 2026 at 9:00 AM",
  });
}

function triggerSuccess() {
  demoToast.success({
    title: "Deployment complete",
    description: "Your changes are now live in production.",
  });
}

function triggerError() {
  demoToast.error({
    title: "Unable to save changes",
    description: "Please check your network connection and try again.",
  });
}

function triggerAction() {
  demoToast({
    title: "Item archived",
    description: "The record was moved to the archive.",
    action: {
      label: "Undo",
      onAction: () => {
        demoToast.info({ title: "Restored item" });
      },
    },
  });
}

function triggerPromise() {
  demoToast.promise(
    new Promise<string>((resolve) => {
      setTimeout(() => resolve("v2.4.0"), 1200);
    }),
    {
      loading: "Publishing release...",
      success: (version) => ({
        title: `Published ${version}`,
        description: "All registry artifacts are up to date.",
      }),
      error: "Failed to publish release",
    },
  );
}
</script>

<template>
  <PreviewFrame>
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline" size="sm" @click="triggerDefault">Default</Button>
      <Button variant="outline" size="sm" @click="triggerSuccess">Success</Button>
      <Button variant="outline" size="sm" @click="triggerError">Error</Button>
      <Button variant="outline" size="sm" @click="triggerAction">With Action</Button>
      <Button variant="outline" size="sm" @click="triggerPromise">Promise</Button>
    </div>
    <Toaster :toaster="demoToast" />
  </PreviewFrame>
</template>

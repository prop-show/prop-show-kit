<script setup lang="ts">
import { Webhooks } from "../../../ui/registry/webhooks";
import webhooksCode from "../../../ui/registry/webhooks/Webhooks.vue?raw";
import dialogCode from "../../../ui/registry/webhooks/CreateWebhookDialog.vue?raw";
import indexCode from "../../../ui/registry/webhooks/index.ts?raw";

const files = [
  { path: "webhooks/Webhooks.vue", code: webhooksCode },
  { path: "webhooks/CreateWebhookDialog.vue", code: dialogCode },
  { path: "webhooks/index.ts", code: indexCode },
];
</script>

<template>
  <ComponentPreview source="webhooks/Webhooks.vue" registry="webhooks" :files="files" :height="640">
    <Webhooks />
  </ComponentPreview>
</template>

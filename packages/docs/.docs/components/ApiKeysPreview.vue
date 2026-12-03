<script setup lang="ts">
import { ApiKeys } from "../../../ui/registry/api-keys";
import apiKeysCode from "../../../ui/registry/api-keys/ApiKeys.vue?raw";
import dialogCode from "../../../ui/registry/api-keys/CreateApiKeyDialog.vue?raw";
import indexCode from "../../../ui/registry/api-keys/index.ts?raw";

const files = [
  { path: "api-keys/ApiKeys.vue", code: apiKeysCode },
  { path: "api-keys/CreateApiKeyDialog.vue", code: dialogCode },
  { path: "api-keys/index.ts", code: indexCode },
];
</script>

<template>
  <ComponentPreview source="api-keys/ApiKeys.vue" registry="api-keys" :files="files" :height="600">
    <ApiKeys />
  </ComponentPreview>
</template>

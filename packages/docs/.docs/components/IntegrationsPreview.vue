<script setup lang="ts">
import { Integrations } from "../../../ui/registry/integrations";
import file0Code from "../../../ui/registry/integrations/Integrations.vue?raw";
import file1Code from "../../../ui/registry/integrations/ConfigureIntegrationDialog.vue?raw";
import file2Code from "../../../ui/registry/integrations/index.ts?raw";

const files = [
  { path: "integrations/Integrations.vue", code: file0Code },
  { path: "integrations/ConfigureIntegrationDialog.vue", code: file1Code },
  { path: "integrations/index.ts", code: file2Code },
];
</script>

<template>
  <ComponentPreview
    source="integrations/Integrations.vue"
    registry="integrations"
    :files="files"
    :height="640"
  >
    <Integrations />
  </ComponentPreview>
</template>

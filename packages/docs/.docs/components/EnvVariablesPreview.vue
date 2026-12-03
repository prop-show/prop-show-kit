<script setup lang="ts">
import { EnvVariables } from "../../../ui/registry/env-variables";
import envCode from "../../../ui/registry/env-variables/EnvVariables.vue?raw";
import dialogCode from "../../../ui/registry/env-variables/AddEnvVariableDialog.vue?raw";
import indexCode from "../../../ui/registry/env-variables/index.ts?raw";

const files = [
  { path: "env-variables/EnvVariables.vue", code: envCode },
  { path: "env-variables/AddEnvVariableDialog.vue", code: dialogCode },
  { path: "env-variables/index.ts", code: indexCode },
];
</script>

<template>
  <ComponentPreview
    source="env-variables/EnvVariables.vue"
    registry="env-variables"
    :files="files"
    :height="660"
  >
    <EnvVariables />
  </ComponentPreview>
</template>

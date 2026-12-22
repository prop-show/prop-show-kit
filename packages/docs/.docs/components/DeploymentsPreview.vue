<script setup lang="ts">
import { Deployments } from "../../../ui/registry/deployments";
import file0Code from "../../../ui/registry/deployments/Deployments.vue?raw";
import file1Code from "../../../ui/registry/deployments/index.ts?raw";

const files = [
  { path: "deployments/Deployments.vue", code: file0Code },
  { path: "deployments/index.ts", code: file1Code },
];
</script>

<template>
  <ComponentPreview
    source="deployments/Deployments.vue"
    registry="deployments"
    :files="files"
    :height="680"
  >
    <Deployments />
  </ComponentPreview>
</template>

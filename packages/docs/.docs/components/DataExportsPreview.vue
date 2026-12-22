<script setup lang="ts">
import { DataExports } from "../../../ui/registry/data-exports";
import file0Code from "../../../ui/registry/data-exports/DataExports.vue?raw";
import file1Code from "../../../ui/registry/data-exports/index.ts?raw";

const files = [
  { path: "data-exports/DataExports.vue", code: file0Code },
  { path: "data-exports/index.ts", code: file1Code },
];
</script>

<template>
  <ComponentPreview
    source="data-exports/DataExports.vue"
    registry="data-exports"
    :files="files"
    :height="720"
  >
    <DataExports />
  </ComponentPreview>
</template>

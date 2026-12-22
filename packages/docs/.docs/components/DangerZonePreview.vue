<script setup lang="ts">
import { DangerZone } from "../../../ui/registry/danger-zone";
import file0Code from "../../../ui/registry/danger-zone/DangerZone.vue?raw";
import file1Code from "../../../ui/registry/danger-zone/index.ts?raw";

const files = [
  { path: "danger-zone/DangerZone.vue", code: file0Code },
  { path: "danger-zone/index.ts", code: file1Code },
];
</script>

<template>
  <ComponentPreview
    source="danger-zone/DangerZone.vue"
    registry="danger-zone"
    :files="files"
    :height="540"
  >
    <DangerZone />
  </ComponentPreview>
</template>

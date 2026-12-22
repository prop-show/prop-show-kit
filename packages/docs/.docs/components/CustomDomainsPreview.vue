<script setup lang="ts">
import { CustomDomains } from "../../../ui/registry/custom-domains";
import file0Code from "../../../ui/registry/custom-domains/CustomDomains.vue?raw";
import file1Code from "../../../ui/registry/custom-domains/AddDomainDialog.vue?raw";
import file2Code from "../../../ui/registry/custom-domains/index.ts?raw";

const files = [
  { path: "custom-domains/CustomDomains.vue", code: file0Code },
  { path: "custom-domains/AddDomainDialog.vue", code: file1Code },
  { path: "custom-domains/index.ts", code: file2Code },
];
</script>

<template>
  <ComponentPreview
    source="custom-domains/CustomDomains.vue"
    registry="custom-domains"
    :files="files"
    :height="680"
  >
    <CustomDomains />
  </ComponentPreview>
</template>

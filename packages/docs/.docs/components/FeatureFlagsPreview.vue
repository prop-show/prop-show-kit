<script setup lang="ts">
import { FeatureFlags } from "../../../ui/registry/feature-flags";
import file0Code from "../../../ui/registry/feature-flags/FeatureFlags.vue?raw";
import file1Code from "../../../ui/registry/feature-flags/CreateFeatureFlagDialog.vue?raw";
import file2Code from "../../../ui/registry/feature-flags/index.ts?raw";

const files = [
  { path: "feature-flags/FeatureFlags.vue", code: file0Code },
  { path: "feature-flags/CreateFeatureFlagDialog.vue", code: file1Code },
  { path: "feature-flags/index.ts", code: file2Code },
];
</script>

<template>
  <ComponentPreview
    source="feature-flags/FeatureFlags.vue"
    registry="feature-flags"
    :files="files"
    :height="680"
  >
    <FeatureFlags />
  </ComponentPreview>
</template>

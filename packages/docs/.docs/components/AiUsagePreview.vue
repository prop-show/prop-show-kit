<script setup lang="ts">
import { AiUsage } from "../../../ui/registry/ai-usage";
import file0Code from "../../../ui/registry/ai-usage/AiUsage.vue?raw";
import file1Code from "../../../ui/registry/ai-usage/index.ts?raw";

const files = [
  { path: "ai-usage/AiUsage.vue", code: file0Code },
  { path: "ai-usage/index.ts", code: file1Code },
];
</script>

<template>
  <ComponentPreview source="ai-usage/AiUsage.vue" registry="ai-usage" :files="files" :height="760">
    <AiUsage />
  </ComponentPreview>
</template>

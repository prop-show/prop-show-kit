<script setup lang="ts">
import { AlertRules } from "../../../ui/registry/alert-rules";
import file0Code from "../../../ui/registry/alert-rules/AlertRules.vue?raw";
import file1Code from "../../../ui/registry/alert-rules/CreateAlertRuleDialog.vue?raw";
import file2Code from "../../../ui/registry/alert-rules/index.ts?raw";

const files = [
  { path: "alert-rules/AlertRules.vue", code: file0Code },
  { path: "alert-rules/CreateAlertRuleDialog.vue", code: file1Code },
  { path: "alert-rules/index.ts", code: file2Code },
];
</script>

<template>
  <ComponentPreview
    source="alert-rules/AlertRules.vue"
    registry="alert-rules"
    :files="files"
    :height="660"
  >
    <AlertRules />
  </ComponentPreview>
</template>

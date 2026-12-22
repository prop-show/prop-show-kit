<script setup lang="ts">
import { SsoSettings } from "../../../ui/registry/sso-settings";
import file0Code from "../../../ui/registry/sso-settings/SsoSettings.vue?raw";
import file1Code from "../../../ui/registry/sso-settings/index.ts?raw";

const files = [
  { path: "sso-settings/SsoSettings.vue", code: file0Code },
  { path: "sso-settings/index.ts", code: file1Code },
];
</script>

<template>
  <ComponentPreview
    source="sso-settings/SsoSettings.vue"
    registry="sso-settings"
    :files="files"
    :height="760"
  >
    <SsoSettings />
  </ComponentPreview>
</template>

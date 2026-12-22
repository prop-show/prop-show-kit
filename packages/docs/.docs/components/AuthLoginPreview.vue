<script setup lang="ts">
import { AuthLogin } from "../../../ui/registry/auth-login";
import file0Code from "../../../ui/registry/auth-login/AuthLogin.vue?raw";
import file1Code from "../../../ui/registry/auth-login/index.ts?raw";

const files = [
  { path: "auth-login/AuthLogin.vue", code: file0Code },
  { path: "auth-login/index.ts", code: file1Code },
];
</script>

<template>
  <ComponentPreview
    source="auth-login/AuthLogin.vue"
    registry="auth-login"
    :files="files"
    :height="640"
  >
    <AuthLogin />
  </ComponentPreview>
</template>

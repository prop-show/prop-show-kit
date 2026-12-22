<script setup lang="ts">
import { AccountSecurity } from "../../../ui/registry/account-security";
import file0Code from "../../../ui/registry/account-security/AccountSecurity.vue?raw";
import file1Code from "../../../ui/registry/account-security/index.ts?raw";

const files = [
  { path: "account-security/AccountSecurity.vue", code: file0Code },
  { path: "account-security/index.ts", code: file1Code },
];
</script>

<template>
  <ComponentPreview
    source="account-security/AccountSecurity.vue"
    registry="account-security"
    :files="files"
    :height="760"
  >
    <AccountSecurity />
  </ComponentPreview>
</template>

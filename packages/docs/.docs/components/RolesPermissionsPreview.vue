<script setup lang="ts">
import { RolesPermissions } from "../../../ui/registry/roles-permissions";
import file0Code from "../../../ui/registry/roles-permissions/RolesPermissions.vue?raw";
import file1Code from "../../../ui/registry/roles-permissions/CreateRoleDialog.vue?raw";
import file2Code from "../../../ui/registry/roles-permissions/index.ts?raw";

const files = [
  { path: "roles-permissions/RolesPermissions.vue", code: file0Code },
  { path: "roles-permissions/CreateRoleDialog.vue", code: file1Code },
  { path: "roles-permissions/index.ts", code: file2Code },
];
</script>

<template>
  <ComponentPreview
    source="roles-permissions/RolesPermissions.vue"
    registry="roles-permissions"
    :files="files"
    :height="620"
  >
    <RolesPermissions />
  </ComponentPreview>
</template>

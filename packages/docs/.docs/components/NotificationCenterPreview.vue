<script setup lang="ts">
import { NotificationCenter } from "../../../ui/registry/notification-center";
import file0Code from "../../../ui/registry/notification-center/NotificationCenter.vue?raw";
import file1Code from "../../../ui/registry/notification-center/index.ts?raw";

const files = [
  { path: "notification-center/NotificationCenter.vue", code: file0Code },
  { path: "notification-center/index.ts", code: file1Code },
];
</script>

<template>
  <ComponentPreview
    source="notification-center/NotificationCenter.vue"
    registry="notification-center"
    :files="files"
    :height="660"
  >
    <NotificationCenter />
  </ComponentPreview>
</template>

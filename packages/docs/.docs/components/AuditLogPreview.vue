<script setup lang="ts">
import { AuditLog } from "../../../ui/registry/audit-log";
import auditLogCode from "../../../ui/registry/audit-log/AuditLog.vue?raw";
import indexCode from "../../../ui/registry/audit-log/index.ts?raw";

const files = [
  { path: "audit-log/AuditLog.vue", code: auditLogCode },
  { path: "audit-log/index.ts", code: indexCode },
];
</script>

<template>
  <ComponentPreview
    source="audit-log/AuditLog.vue"
    registry="audit-log"
    :files="files"
    :height="640"
  >
    <AuditLog />
  </ComponentPreview>
</template>

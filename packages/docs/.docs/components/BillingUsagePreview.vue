<script setup lang="ts">
import { BillingUsage } from "../../../ui/registry/billing-usage";
import billingCode from "../../../ui/registry/billing-usage/BillingUsage.vue?raw";
import indexCode from "../../../ui/registry/billing-usage/index.ts?raw";

const files = [
  { path: "billing-usage/BillingUsage.vue", code: billingCode },
  { path: "billing-usage/index.ts", code: indexCode },
];
</script>

<template>
  <ComponentPreview
    source="billing-usage/BillingUsage.vue"
    registry="billing-usage"
    :files="files"
    :height="760"
  >
    <BillingUsage />
  </ComponentPreview>
</template>

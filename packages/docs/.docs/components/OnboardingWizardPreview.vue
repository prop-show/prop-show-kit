<script setup lang="ts">
import { OnboardingWizard } from "../../../ui/registry/onboarding-wizard";
import file0Code from "../../../ui/registry/onboarding-wizard/OnboardingWizard.vue?raw";
import file1Code from "../../../ui/registry/onboarding-wizard/index.ts?raw";

const files = [
  { path: "onboarding-wizard/OnboardingWizard.vue", code: file0Code },
  { path: "onboarding-wizard/index.ts", code: file1Code },
];
</script>

<template>
  <ComponentPreview
    source="onboarding-wizard/OnboardingWizard.vue"
    registry="onboarding-wizard"
    :files="files"
    :height="620"
  >
    <OnboardingWizard />
  </ComponentPreview>
</template>

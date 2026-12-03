<script setup lang="ts">
import { shallowRef, useId } from "vue";
import { Checkbox } from "../../../ui/registry/ui-sdk/ui-sdk-checkbox";
import { Input } from "../../../ui/registry/ui-sdk/ui-sdk-input";
import { Label } from "../../../ui/registry/ui-sdk/ui-sdk-label";

const emailId = useId();
const termsId = useId();
const accepted = shallowRef(false);
</script>

<template>
  <PreviewFrame>
    <div class="w-full max-w-xs space-y-4">
      <div class="grid gap-2">
        <Label :for="emailId">Email</Label>
        <Input :id="emailId" type="email" placeholder="you@example.com" />
      </div>
      <div class="flex items-center gap-2">
        <Checkbox :id="termsId" v-model:checked="accepted" />
        <Label :for="termsId">Accept terms and conditions</Label>
      </div>
    </div>
  </PreviewFrame>
</template>

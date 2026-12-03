<script setup lang="ts">
import { shallowRef } from "vue";
import { Button } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import { Checkbox } from "../../../ui/registry/ui-sdk/ui-sdk-checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "../../../ui/registry/ui-sdk/ui-sdk-field";
import { Input } from "../../../ui/registry/ui-sdk/ui-sdk-input";

const email = shallowRef("");
const updates = shallowRef(true);
</script>

<template>
  <PreviewFrame>
    <form class="w-full max-w-sm" @submit.prevent>
      <FieldSet>
        <FieldLegend>Notifications</FieldLegend>
        <FieldDescription>Choose where deployment alerts are sent.</FieldDescription>
        <FieldGroup class="gap-5">
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input v-model="email" type="email" required placeholder="you@example.com" />
            <FieldDescription>Used for build failures and security notices.</FieldDescription>
            <FieldError match="valueMissing">Please enter an email address.</FieldError>
            <FieldError match="typeMismatch">Enter a valid email address.</FieldError>
          </Field>

          <FieldSeparator />

          <Field orientation="horizontal">
            <Checkbox v-model="updates" />
            <FieldContent>
              <FieldLabel>Weekly digest</FieldLabel>
              <FieldDescription>Receive a summary every Monday morning.</FieldDescription>
            </FieldContent>
          </Field>

          <div>
            <Button type="submit" size="sm">Save preferences</Button>
          </div>
        </FieldGroup>
      </FieldSet>
    </form>
  </PreviewFrame>
</template>

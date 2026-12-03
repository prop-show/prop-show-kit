<script setup lang="ts">
import { shallowRef, useId } from "vue";
import { Label } from "../../../ui/registry/ui-sdk/ui-sdk-label";
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from "../../../ui/registry/ui-sdk/ui-sdk-number-field";

const baseId = useId();
const seats = shallowRef<number | null>(5);
const budget = shallowRef<number | null>(250);
</script>

<template>
  <PreviewFrame>
    <div class="w-full max-w-56 space-y-4">
      <NumberField v-model="seats" :min="1" :max="50">
        <Label :for="`${baseId}-seats`">Seats</Label>
        <NumberFieldContent>
          <NumberFieldDecrement />
          <NumberFieldInput :id="`${baseId}-seats`" />
          <NumberFieldIncrement />
        </NumberFieldContent>
      </NumberField>

      <NumberField
        v-model="budget"
        :min="0"
        :step="25"
        locale="en-US"
        :format="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"
      >
        <Label :for="`${baseId}-budget`">Monthly budget</Label>
        <NumberFieldContent>
          <NumberFieldDecrement />
          <NumberFieldInput :id="`${baseId}-budget`" />
          <NumberFieldIncrement />
        </NumberFieldContent>
      </NumberField>
    </div>
  </PreviewFrame>
</template>

<script setup lang="ts">
import { shallowRef } from "vue";
import {
  PinInput,
  PinInputGroup,
  PinInputSeparator,
  PinInputSlot,
} from "../../../ui/registry/ui-sdk/ui-sdk-pin-input";

const code = shallowRef("482");
</script>

<template>
  <PreviewFrame>
    <div class="flex flex-col items-center gap-3">
      <PinInput v-model="code" :max-length="6" aria-label="One-time verification code">
        <PinInputGroup>
          <PinInputSlot :index="0" />
          <PinInputSlot :index="1" />
          <PinInputSlot :index="2" />
        </PinInputGroup>
        <PinInputSeparator />
        <PinInputGroup>
          <PinInputSlot :index="3" />
          <PinInputSlot :index="4" />
          <PinInputSlot :index="5" />
        </PinInputGroup>
      </PinInput>
      <p class="text-muted-foreground m-0 text-xs tabular-nums">
        {{
          code.length === 6 ? `Entered code: ${code}` : `Enter your 6-digit code (${code.length}/6)`
        }}
      </p>
    </div>
  </PreviewFrame>
</template>

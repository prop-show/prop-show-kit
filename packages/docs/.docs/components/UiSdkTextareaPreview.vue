<script setup lang="ts">
import { shallowRef, useId } from "vue";
import { Button } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import { Label } from "../../../ui/registry/ui-sdk/ui-sdk-label";
import { Textarea } from "../../../ui/registry/ui-sdk/ui-sdk-textarea";

const messageId = useId();
const message = shallowRef("");
const sent = shallowRef("");

function submit(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return;
  sent.value = trimmed;
}
</script>

<template>
  <PreviewFrame>
    <form class="w-full max-w-sm space-y-3" @submit.prevent="submit(message)">
      <div class="grid gap-2">
        <Label :for="messageId">Your message</Label>
        <Textarea
          :id="messageId"
          v-model="message"
          auto-resize
          submit-shortcut="mod+enter"
          placeholder="Type your message here."
          @submit="submit"
        />
        <p class="text-xs text-muted-foreground">Press Ctrl/⌘ + Enter to send.</p>
      </div>
      <div class="flex items-center justify-between gap-2">
        <Button type="submit" size="sm">Send message</Button>
        <p v-if="sent" role="status" class="truncate text-xs text-muted-foreground">
          Sent: {{ sent }}
        </p>
      </div>
    </form>
  </PreviewFrame>
</template>

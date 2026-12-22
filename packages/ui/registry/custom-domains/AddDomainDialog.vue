<script setup lang="ts">
import { computed, shallowRef, useId, watch } from "vue";
import { PlusIcon } from "@lucide/vue";
import { LayerDialog } from "@/components/layer-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type DomainEnvironment = "Production" | "Preview";

const props = defineProps<{ existingDomains: string[] }>();
const emit = defineEmits<{
  add: [payload: { domain: string; environment: DomainEnvironment }];
}>();

const formId = useId();
const open = shallowRef(false);
const domain = shallowRef("");
const environment = shallowRef<DomainEnvironment>("Production");

const domainError = computed(() => {
  const value = domain.value.trim().toLowerCase();
  if (!value) return "";
  if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(value)) {
    return "Enter a valid hostname such as app.example.com.";
  }
  if (props.existingDomains.includes(value)) {
    return "This domain is already connected to the workspace.";
  }
  return "";
});

const canSubmit = computed(() => !!domain.value.trim() && !domainError.value);

watch(open, (isOpen) => {
  if (!isOpen) {
    domain.value = "";
    environment.value = "Production";
  }
});

function submit() {
  if (!canSubmit.value) return;
  emit("add", {
    domain: domain.value.trim().toLowerCase(),
    environment: environment.value,
  });
  open.value = false;
}
</script>

<template>
  <LayerDialog
    v-model:open="open"
    title="Add custom domain"
    description="Connect a domain and verify DNS ownership to provision an automatic TLS certificate."
    action-label="Add domain"
    action-type="submit"
    :form="formId"
    :action-disabled="!canSubmit"
  >
    <template #trigger>
      <Button type="button">
        <PlusIcon aria-hidden="true" class="size-4" />
        Add domain
      </Button>
    </template>

    <form :id="formId" class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label for="custom-domain-host">Domain name</Label>
        <Input
          id="custom-domain-host"
          v-model="domain"
          placeholder="app.example.com"
          autocomplete="off"
        />
        <p v-if="domainError" class="text-xs text-destructive">{{ domainError }}</p>
      </div>

      <div class="space-y-2">
        <Label for="custom-domain-env">Target environment</Label>
        <Select v-model="environment">
          <SelectTrigger id="custom-domain-env" class="w-full">
            <SelectValue placeholder="Select environment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Production">Production</SelectItem>
            <SelectItem value="Preview">Preview</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </form>
  </LayerDialog>
</template>

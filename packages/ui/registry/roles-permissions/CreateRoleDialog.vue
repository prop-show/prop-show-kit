<script setup lang="ts">
import { computed, shallowRef, useId, watch } from "vue";
import { PlusIcon } from "@lucide/vue";
import { LayerDialog } from "@/components/layer-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const props = defineProps<{ existingNames: string[] }>();
const emit = defineEmits<{
  create: [payload: { name: string; description: string }];
}>();

const formId = useId();
const open = shallowRef(false);
const name = shallowRef("");
const description = shallowRef("");

const nameError = computed(() => {
  const trimmed = name.value.trim();
  if (!trimmed) return "";
  if (props.existingNames.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
    return "A role with this name already exists.";
  }
  return "";
});

const canSubmit = computed(() => !!name.value.trim() && !nameError.value);

watch(open, (isOpen) => {
  if (!isOpen) {
    name.value = "";
    description.value = "";
  }
});

function submit() {
  if (!canSubmit.value) return;
  emit("create", {
    name: name.value.trim(),
    description: description.value.trim() || "Custom workspace role.",
  });
  open.value = false;
}
</script>

<template>
  <LayerDialog
    v-model:open="open"
    title="Create custom role"
    description="Define a role and fine-tune its permissions in the matrix."
    action-label="Create role"
    action-type="submit"
    :form="formId"
    :action-disabled="!canSubmit"
  >
    <template #trigger>
      <Button type="button">
        <PlusIcon aria-hidden="true" class="size-4" />
        New role
      </Button>
    </template>

    <form :id="formId" class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label for="role-name">Role name</Label>
        <Input id="role-name" v-model="name" placeholder="Release manager" />
        <p v-if="nameError" class="text-xs text-destructive">{{ nameError }}</p>
      </div>

      <div class="space-y-2">
        <Label for="role-description">Description</Label>
        <Textarea
          id="role-description"
          v-model="description"
          rows="3"
          placeholder="Can deploy builds and manage preview environments."
        />
      </div>
    </form>
  </LayerDialog>
</template>

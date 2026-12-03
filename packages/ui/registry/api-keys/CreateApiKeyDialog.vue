<script setup lang="ts">
import { computed, shallowRef, useId, watch } from "vue";
import { PlusIcon } from "@lucide/vue";
import { LayerDialog } from "@/components/layer-dialog";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export type ApiKeyScope = "Read-only" | "Deploy" | "Full access";
export type ApiKeyExpiry = "30 days" | "90 days" | "Never";

const props = defineProps<{ existingNames: string[] }>();
const emit = defineEmits<{
  create: [payload: { name: string; scope: ApiKeyScope; expiry: ApiKeyExpiry }];
}>();

const formId = useId();
const open = shallowRef(false);
const name = shallowRef("");
const scope = shallowRef<ApiKeyScope>("Deploy");
const expiry = shallowRef<ApiKeyExpiry>("90 days");

const scopes: { value: ApiKeyScope; description: string }[] = [
  { value: "Read-only", description: "Read projects, deployments, and metrics." },
  { value: "Deploy", description: "Trigger deployments and manage previews." },
  { value: "Full access", description: "Manage team members, keys, and settings." },
];
const expiries: ApiKeyExpiry[] = ["30 days", "90 days", "Never"];

const error = computed(() => {
  const normalized = name.value.trim().toLowerCase();
  if (!normalized) return "";
  return props.existingNames.some((item) => item.toLowerCase() === normalized)
    ? "An API key with this name already exists."
    : "";
});

watch(open, (isOpen) => {
  if (!isOpen) {
    name.value = "";
    scope.value = "Deploy";
    expiry.value = "90 days";
  }
});

function submit() {
  const trimmed = name.value.trim();
  if (!trimmed || error.value) return;
  emit("create", { name: trimmed, scope: scope.value, expiry: expiry.value });
  open.value = false;
}
</script>

<template>
  <LayerDialog
    v-model:open="open"
    title="Create API key"
    description="Generate a scoped token for CI pipelines or external integrations."
    action-label="Create key"
    action-type="submit"
    :form="formId"
    :action-disabled="!!error || !name.trim()"
  >
    <template #trigger>
      <Button type="button">
        <PlusIcon aria-hidden="true" class="size-4" />
        Create key
      </Button>
    </template>
    <form :id="formId" class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label :for="`${formId}-name`">Key name</Label>
        <Input
          :id="`${formId}-name`"
          v-model="name"
          name="key-name"
          placeholder="e.g. GitHub Actions CI"
          autocomplete="off"
          required
          maxlength="60"
          :aria-invalid="!!error || undefined"
          :aria-describedby="error ? `${formId}-error` : undefined"
        />
        <p v-if="error" :id="`${formId}-error`" role="alert" class="text-sm text-destructive">
          {{ error }}
        </p>
      </div>

      <fieldset class="space-y-2">
        <legend class="text-sm font-medium">Permission scope</legend>
        <RadioGroup v-model="scope" class="gap-2">
          <Label
            v-for="item in scopes"
            :key="item.value"
            :for="`${formId}-scope-${item.value}`"
            class="flex cursor-pointer items-start gap-3 rounded-lg border p-3 font-normal transition-colors hover:bg-muted/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-muted/40"
          >
            <RadioGroupItem
              :id="`${formId}-scope-${item.value}`"
              :value="item.value"
              class="mt-0.5"
            />
            <span class="min-w-0 flex-1">
              <span class="block text-sm font-medium">{{ item.value }}</span>
              <span class="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{{
                item.description
              }}</span>
            </span>
          </Label>
        </RadioGroup>
      </fieldset>

      <fieldset class="space-y-2">
        <legend class="text-sm font-medium">Expiration</legend>
        <ButtonGroup aria-label="Key expiration">
          <Button
            v-for="option in expiries"
            :key="option"
            type="button"
            size="sm"
            variant="outline"
            :aria-pressed="expiry === option"
            :class="expiry === option ? 'bg-secondary text-secondary-foreground' : undefined"
            @click="expiry = option"
          >
            {{ option }}
          </Button>
        </ButtonGroup>
      </fieldset>
    </form>
  </LayerDialog>
</template>

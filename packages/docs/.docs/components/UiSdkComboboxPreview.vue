<script setup lang="ts">
import { ref } from "vue";
import {
  Combobox,
  ComboboxAnchor,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxSeparator,
  ComboboxTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-combobox";

const framework = ref<string | null>("vue");
const tags = ref<string[]>(["vue", "tailwind"]);

const frameworks = [
  { value: "vue", label: "Vue" },
  { value: "nuxt", label: "Nuxt" },
  { value: "vite", label: "Vite" },
  { value: "astro", label: "Astro" },
  { value: "svelte", label: "Svelte" },
];

const tagOptions = [
  { value: "vue", label: "Vue" },
  { value: "typescript", label: "TypeScript" },
  { value: "tailwind", label: "Tailwind CSS" },
  { value: "vite", label: "Vite+" },
  { value: "a11y", label: "Accessibility" },
];
</script>

<template>
  <PreviewFrame class="min-h-80">
    <div class="flex w-full max-w-xl flex-wrap items-start justify-center gap-6 self-start">
      <div class="grid w-56 gap-2">
        <Combobox v-model="framework" auto-highlight>
          <ComboboxLabel>Framework</ComboboxLabel>
          <ComboboxAnchor>
            <ComboboxInput placeholder="Search framework..." />
            <ComboboxClear />
            <ComboboxTrigger />
          </ComboboxAnchor>
          <ComboboxContent>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxGroup heading="Frontend">
              <ComboboxItem
                v-for="item in frameworks.slice(0, 3)"
                :key="item.value"
                :value="item.value"
              >
                {{ item.label }}
              </ComboboxItem>
            </ComboboxGroup>
            <ComboboxSeparator />
            <ComboboxGroup heading="Other">
              <ComboboxItem
                v-for="item in frameworks.slice(3)"
                :key="item.value"
                :value="item.value"
              >
                {{ item.label }}
              </ComboboxItem>
            </ComboboxGroup>
          </ComboboxContent>
        </Combobox>
      </div>

      <div class="grid w-64 gap-2">
        <Combobox v-model="tags" multiple auto-highlight>
          <ComboboxLabel>Stack (multiple)</ComboboxLabel>
          <ComboboxChips>
            <ComboboxChip v-for="tag in tags" :key="tag" :value="tag">
              {{ tagOptions.find((t) => t.value === tag)?.label ?? tag }}
              <ComboboxChipRemove />
            </ComboboxChip>
            <ComboboxInput placeholder="Add tag..." />
          </ComboboxChips>
          <ComboboxContent>
            <ComboboxEmpty>No matching tag.</ComboboxEmpty>
            <ComboboxItem v-for="item in tagOptions" :key="item.value" :value="item.value">
              {{ item.label }}
            </ComboboxItem>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  </PreviewFrame>
</template>

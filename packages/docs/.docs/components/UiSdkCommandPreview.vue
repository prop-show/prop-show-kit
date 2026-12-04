<script setup lang="ts">
import {
  CalculatorIcon,
  CalendarIcon,
  CreditCardIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
} from "@lucide/vue";
import { ref } from "vue";
import { Button } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../../../ui/registry/ui-sdk/ui-sdk-command";

const dialogOpen = ref(false);
const lastAction = ref<string | null>(null);

function handleAction(value: string) {
  lastAction.value = value;
  dialogOpen.value = false;
}
</script>

<template>
  <PreviewFrame class="min-h-96">
    <div class="flex w-full max-w-md flex-col items-center gap-4">
      <Command
        class="rounded-lg border shadow-md"
        auto-highlight
        :on-action="(value) => handleAction(value)"
      >
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandGroup heading="Suggestions">
            <CommandItem value="calendar">
              <CalendarIcon aria-hidden="true" />
              <CommandItemText>Calendar</CommandItemText>
            </CommandItem>
            <CommandItem value="search-emoji">
              <SmileIcon aria-hidden="true" />
              <CommandItemText>Search Emoji</CommandItemText>
            </CommandItem>
            <CommandItem value="calculator" disabled>
              <CalculatorIcon aria-hidden="true" />
              <CommandItemText>Calculator</CommandItemText>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem value="profile" shortcut="mod+p">
              <UserIcon aria-hidden="true" />
              <CommandItemText>Profile</CommandItemText>
              <CommandShortcut />
            </CommandItem>
            <CommandItem value="billing" shortcut="mod+b">
              <CreditCardIcon aria-hidden="true" />
              <CommandItemText>Billing</CommandItemText>
              <CommandShortcut />
            </CommandItem>
            <CommandItem value="settings" shortcut="mod+s">
              <SettingsIcon aria-hidden="true" />
              <CommandItemText>Settings</CommandItemText>
              <CommandShortcut />
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
      </Command>

      <div class="flex items-center gap-3 text-xs text-muted-foreground">
        <Button variant="outline" size="sm" @click="dialogOpen = true">Open Command Dialog</Button>
        <span v-if="lastAction">Last action: {{ lastAction }}</span>
      </div>

      <CommandDialog v-model:open="dialogOpen" :on-action="(value) => handleAction(value)">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandGroup heading="Quick Actions">
            <CommandItem value="calendar">
              <CalendarIcon aria-hidden="true" />
              <CommandItemText>Open Calendar</CommandItemText>
            </CommandItem>
            <CommandItem value="profile" shortcut="mod+p">
              <UserIcon aria-hidden="true" />
              <CommandItemText>View Profile</CommandItemText>
              <CommandShortcut />
            </CommandItem>
            <CommandItem value="settings" shortcut="mod+s">
              <SettingsIcon aria-hidden="true" />
              <CommandItemText>Open Settings</CommandItemText>
              <CommandShortcut />
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
      </CommandDialog>
    </div>
  </PreviewFrame>
</template>

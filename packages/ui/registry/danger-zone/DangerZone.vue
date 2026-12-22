<script setup lang="ts">
import { shallowRef, useId } from "vue";
import { ArchiveIcon, ArrowRightLeftIcon, Trash2Icon, TriangleAlertIcon } from "@lucide/vue";
import { DeleteResource } from "@/components/delete-resource";
import { Frame, FrameDescription, FrameHeader, FramePanel, FrameTitle } from "@/components/frame";
import { InlineTip } from "@/components/inline-tip";
import { LayerDialog } from "@/components/layer-dialog";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const workspaceName = "propshow-production";
const ownerEmail = shallowRef("alex@example.com");
const nextOwner = shallowRef("jamie@example.com");
const archived = shallowRef(false);
const deleted = shallowRef(false);
const transferOpen = shallowRef(false);
const deleteOpen = shallowRef(false);
const notice = shallowRef("");
const transferFormId = useId();

const candidates = ["jamie@example.com", "sam@example.com", "taylor@example.com"];

function confirmTransfer() {
  ownerEmail.value = nextOwner.value;
  transferOpen.value = false;
  notice.value = `Transferred ownership of ${workspaceName} to ${ownerEmail.value} in this preview.`;
}

function toggleArchive() {
  archived.value = !archived.value;
  notice.value = archived.value
    ? `Archived ${workspaceName}. Deployments and webhooks are paused.`
    : `Restored ${workspaceName} to active status.`;
}

function confirmDelete() {
  deleted.value = true;
  deleteOpen.value = false;
  notice.value = `Scheduled ${workspaceName} for permanent deletion in this preview.`;
}

function resetPreview() {
  deleted.value = false;
  archived.value = false;
  ownerEmail.value = "alex@example.com";
  notice.value = "Restored preview workspace state.";
}
</script>

<template>
  <section aria-label="Danger zone" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Danger zone</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Irreversible and high-impact workspace operations protected by explicit confirmation.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <StatusBadge variant="outline" :color="deleted ? 'red' : archived ? 'orange' : 'green'">
          {{ deleted ? "Deleted" : archived ? "Archived" : "Active" }}
        </StatusBadge>
        <Button v-if="deleted" type="button" variant="outline" size="sm" @click="resetPreview">
          Reset preview
        </Button>
      </div>
    </header>

    <InlineTip v-if="notice" :variant="deleted ? 'warning' : 'info'" role="status">
      {{ notice }}
    </InlineTip>

    <Frame class="border-destructive/30">
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2 text-destructive">
          <TriangleAlertIcon aria-hidden="true" class="size-4" />
          Destructive actions
        </FrameTitle>
        <FrameDescription>
          Current workspace: <span class="font-mono text-foreground">{{ workspaceName }}</span> ·
          Owner: <span class="text-foreground">{{ ownerEmail }}</span>
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul aria-label="Danger zone actions" class="divide-y divide-border">
          <li class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div class="space-y-1">
              <p class="text-sm font-medium">Transfer ownership</p>
              <p class="text-xs text-muted-foreground">
                Reassign billing control and owner privileges to another team member.
              </p>
            </div>
            <LayerDialog
              v-model:open="transferOpen"
              title="Transfer workspace ownership"
              description="Choose the member who will become the new owner of this workspace."
              action-label="Transfer ownership"
              action-type="submit"
              :form="transferFormId"
            >
              <template #trigger>
                <Button type="button" variant="outline" size="sm" :disabled="deleted">
                  <ArrowRightLeftIcon aria-hidden="true" class="size-3.5" />
                  Transfer
                </Button>
              </template>

              <form :id="transferFormId" class="space-y-3" @submit.prevent="confirmTransfer">
                <div class="space-y-2">
                  <Label for="danger-next-owner">New owner</Label>
                  <Select v-model="nextOwner">
                    <SelectTrigger id="danger-next-owner" class="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem v-for="email in candidates" :key="email" :value="email">
                        {{ email }}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </form>
            </LayerDialog>
          </li>

          <li class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div class="space-y-1">
              <p class="text-sm font-medium">
                {{ archived ? "Restore workspace" : "Archive workspace" }}
              </p>
              <p class="text-xs text-muted-foreground">
                Pause deployments and webhooks while preserving audit logs and settings read-only.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              :disabled="deleted"
              @click="toggleArchive"
            >
              <ArchiveIcon aria-hidden="true" class="size-3.5" />
              {{ archived ? "Restore" : "Archive" }}
            </Button>
          </li>

          <li class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div class="space-y-1">
              <p class="text-sm font-medium">Delete workspace</p>
              <p class="text-xs text-muted-foreground">
                Permanently remove deployments, environment variables, API keys, and custom domains.
              </p>
            </div>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              :disabled="deleted"
              @click="deleteOpen = true"
            >
              <Trash2Icon aria-hidden="true" class="size-3.5" />
              Delete workspace
            </Button>
          </li>
        </ul>
      </FramePanel>
    </Frame>

    <DeleteResource
      v-model:open="deleteOpen"
      resource-type="workspace"
      :resource-name="workspaceName"
      delete-button-text="Delete workspace"
      @delete="confirmDelete"
    >
      <template #description>
        Deleting
        <strong class="font-mono font-medium text-foreground">{{ workspaceName }}</strong>
        permanently revokes all API keys, removes domains, and cannot be undone.
      </template>
    </DeleteResource>
  </section>
</template>

<script setup lang="ts">
import { ref, shallowRef } from "vue";
import { DownloadIcon, FileSpreadsheetIcon, LoaderCircleIcon } from "@lucide/vue";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/components/frame";
import { InlineCopyText } from "@/components/inline-copy-text";
import { InlineTip } from "@/components/inline-tip";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ExportFormat = "CSV" | "JSON";

interface ExportJob {
  id: string;
  scopes: string[];
  format: ExportFormat;
  size: string;
  createdAt: string;
  status: "Ready" | "Processing" | "Expired";
}

const availableScopes = [
  { id: "audit-log", label: "Audit log events" },
  { id: "members", label: "Team directory" },
  { id: "invoices", label: "Billing & invoices" },
  { id: "deployments", label: "Deployment history" },
];

const selectedScopes = ref<string[]>(["audit-log", "members"]);
const format = shallowRef<ExportFormat>("CSV");
const exporting = shallowRef(false);
const notice = shallowRef("");

const jobs = ref<ExportJob[]>([
  {
    id: "exp_904c2a1b",
    scopes: ["audit-log", "invoices"],
    format: "CSV",
    size: "4.2 MB",
    createdAt: "14 minutes ago",
    status: "Ready",
  },
  {
    id: "exp_731e8f02",
    scopes: ["members", "deployments"],
    format: "JSON",
    size: "1.8 MB",
    createdAt: "2 days ago",
    status: "Ready",
  },
  {
    id: "exp_519a0d44",
    scopes: ["audit-log"],
    format: "CSV",
    size: "9.6 MB",
    createdAt: "14 days ago",
    status: "Expired",
  },
]);

function toggleScope(scopeId: string, checked: boolean | "indeterminate") {
  if (checked === true) {
    if (!selectedScopes.value.includes(scopeId)) {
      selectedScopes.value = [...selectedScopes.value, scopeId];
    }
  } else {
    selectedScopes.value = selectedScopes.value.filter((item) => item !== scopeId);
  }
}

function startExport() {
  if (!selectedScopes.value.length || exporting.value) return;
  exporting.value = true;
  const newJob: ExportJob = {
    id: `exp_${Math.random().toString(16).slice(2, 10)}`,
    scopes: [...selectedScopes.value],
    format: format.value,
    size: "Generating…",
    createdAt: "Just now",
    status: "Processing",
  };
  jobs.value.unshift(newJob);

  setTimeout(() => {
    newJob.status = "Ready";
    newJob.size = `${(1.2 + Math.random() * 4.5).toFixed(1)} MB`;
    exporting.value = false;
    notice.value = `Export ${newJob.id} (${newJob.format}) is ready to download.`;
  }, 500);
}

function downloadJob(job: ExportJob) {
  notice.value = `Simulated download for ${job.id}.${job.format.toLowerCase()} (${job.size}).`;
}

function statusColor(status: ExportJob["status"]) {
  if (status === "Ready") return "green";
  if (status === "Processing") return "blue";
  return "gray";
}
</script>

<template>
  <section aria-label="Data exports" class="w-full max-w-5xl min-w-0 space-y-6">
    <header>
      <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Compliance</p>
      <h2 class="mt-2 text-2xl font-semibold tracking-tight">Data exports</h2>
      <p class="mt-1 text-sm text-muted-foreground">
        Generate portable snapshots of workspace activity, billing records, and team rosters.
      </p>
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <FileSpreadsheetIcon aria-hidden="true" class="size-4 text-muted-foreground" />
          New export job
        </FrameTitle>
        <FrameDescription>
          Choose datasets and output format. Links remain valid for 7 days.
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="space-y-4">
        <div class="grid gap-3 sm:grid-cols-2">
          <label
            v-for="scope in availableScopes"
            :key="scope.id"
            class="flex cursor-pointer items-center gap-2.5 rounded-lg border p-3 text-sm"
          >
            <Checkbox
              :model-value="selectedScopes.includes(scope.id)"
              @update:model-value="toggleScope(scope.id, $event)"
            />
            <span>{{ scope.label }}</span>
          </label>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div class="w-full space-y-2 sm:w-48">
            <Label for="export-format">Format</Label>
            <Select v-model="format">
              <SelectTrigger id="export-format" class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CSV">CSV (.csv)</SelectItem>
                <SelectItem value="JSON">JSON (.json)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="button"
            :disabled="!selectedScopes.length || exporting"
            @click="startExport"
          >
            <LoaderCircleIcon v-if="exporting" aria-hidden="true" class="size-4 animate-spin" />
            <DownloadIcon v-else aria-hidden="true" class="size-4" />
            Request export
          </Button>
        </div>
      </FramePanel>
    </Frame>

    <Frame>
      <FrameHeader>
        <FrameTitle>Recent exports</FrameTitle>
        <FrameDescription
          >Download generated archives or copy job IDs for support.</FrameDescription
        >
      </FrameHeader>
      <FramePanel class="py-0">
        <ul aria-label="Export jobs list" class="divide-y divide-border">
          <li
            v-for="job in jobs"
            :key="job.id"
            class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <InlineCopyText
                  :value="job.id"
                  size="sm"
                  :labels="{ copyAction: `Copy ${job.id}`, copied: 'Job ID copied' }"
                >
                  {{ job.id }}
                </InlineCopyText>
                <Badge variant="secondary">{{ job.format }}</Badge>
                <Badge v-for="scope in job.scopes" :key="scope" variant="outline">
                  {{ scope }}
                </Badge>
              </div>
              <p class="text-xs text-muted-foreground">{{ job.size }} · {{ job.createdAt }}</p>
            </div>

            <div class="flex items-center gap-2">
              <StatusBadge variant="outline" :color="statusColor(job.status)">
                {{ job.status }}
              </StatusBadge>
              <Button
                type="button"
                variant="outline"
                size="sm"
                :disabled="job.status !== 'Ready'"
                @click="downloadJob(job)"
              >
                <DownloadIcon aria-hidden="true" class="size-3.5" />
                Download
              </Button>
            </div>
          </li>
        </ul>
      </FramePanel>
      <FrameFooter aria-live="polite">
        Showing {{ jobs.length }} export {{ jobs.length === 1 ? "job" : "jobs" }}
      </FrameFooter>
    </Frame>
  </section>
</template>

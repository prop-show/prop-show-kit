<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import {
  GlobeIcon,
  LoaderCircleIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  Trash2Icon,
} from "@lucide/vue";
import { DeleteResource } from "@/components/delete-resource";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AddDomainDialog, { type DomainEnvironment } from "./AddDomainDialog.vue";

interface DnsRecord {
  type: "A" | "CNAME" | "TXT";
  name: string;
  value: string;
}

interface CustomDomain {
  id: string;
  domain: string;
  environment: DomainEnvironment;
  primary: boolean;
  status: "Verified" | "Pending DNS" | "SSL Issuing";
  ssl: "Active" | "Pending";
  records: DnsRecord[];
}

const domains = ref<CustomDomain[]>([
  {
    id: "dom-1",
    domain: "kit.prop.show",
    environment: "Production",
    primary: true,
    status: "Verified",
    ssl: "Active",
    records: [{ type: "CNAME", name: "kit", value: "cname.propshow-dns.com" }],
  },
  {
    id: "dom-2",
    domain: "docs.example.com",
    environment: "Production",
    primary: false,
    status: "Pending DNS",
    ssl: "Pending",
    records: [
      { type: "CNAME", name: "docs", value: "cname.propshow-dns.com" },
      { type: "TXT", name: "_propshow-verify.docs", value: "ps-verify=9a4f8c21e0b7" },
    ],
  },
  {
    id: "dom-3",
    domain: "preview.example.com",
    environment: "Preview",
    primary: false,
    status: "Verified",
    ssl: "Active",
    records: [{ type: "CNAME", name: "preview", value: "preview.propshow-dns.com" }],
  },
]);

const verifyingId = shallowRef<string | null>(null);
const pendingDelete = shallowRef<CustomDomain | null>(null);
const deleteOpen = shallowRef(false);
const notice = shallowRef("");

const existingDomains = computed(() => domains.value.map((item) => item.domain.toLowerCase()));
const verifiedCount = computed(
  () => domains.value.filter((item) => item.status === "Verified").length,
);

function handleAdd(payload: { domain: string; environment: DomainEnvironment }) {
  const hostPrefix = payload.domain.split(".")[0] ?? "@";
  domains.value.unshift({
    id: `dom-${Date.now()}`,
    domain: payload.domain,
    environment: payload.environment,
    primary: false,
    status: "Pending DNS",
    ssl: "Pending",
    records: [
      { type: "CNAME", name: hostPrefix, value: "cname.propshow-dns.com" },
      {
        type: "TXT",
        name: `_propshow-verify.${hostPrefix}`,
        value: `ps-verify=${Math.random().toString(16).slice(2, 14)}`,
      },
    ],
  });
  notice.value = `Added ${payload.domain}. Configure the DNS records below and run verification.`;
}

function verifyDomain(item: CustomDomain) {
  if (verifyingId.value) return;
  verifyingId.value = item.id;
  setTimeout(() => {
    item.status = "Verified";
    item.ssl = "Active";
    verifyingId.value = null;
    notice.value = `DNS verified for ${item.domain}. TLS certificate is now active.`;
  }, 450);
}

function setPrimary(item: CustomDomain) {
  for (const entry of domains.value) {
    entry.primary = entry.id === item.id;
  }
  notice.value = `${item.domain} is now the primary production domain.`;
}

function requestDelete(item: CustomDomain) {
  pendingDelete.value = item;
  deleteOpen.value = true;
}

function confirmDelete() {
  if (!pendingDelete.value) return;
  const removed = pendingDelete.value;
  domains.value = domains.value.filter((item) => item.id !== removed.id);
  deleteOpen.value = false;
  pendingDelete.value = null;
  notice.value = `Removed ${removed.domain} from this preview workspace.`;
}

function statusColor(status: CustomDomain["status"]) {
  if (status === "Verified") return "green";
  if (status === "SSL Issuing") return "blue";
  return "orange";
}
</script>

<template>
  <section aria-label="Custom domains" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Custom domains</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Attach custom hostnames, copy required DNS records, and monitor automatic TLS
          provisioning.
        </p>
      </div>
      <AddDomainDialog :existing-domains="existingDomains" @add="handleAdd" />
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <GlobeIcon aria-hidden="true" class="size-4 text-muted-foreground" />
          Connected domains
        </FrameTitle>
        <FrameDescription>
          {{ verifiedCount }} of {{ domains.length }} domains verified with active TLS certificates.
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul v-if="domains.length" aria-label="Custom domains list" class="divide-y divide-border">
          <li v-for="item in domains" :key="item.id" class="space-y-3 py-4">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div class="min-w-0 space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <InlineCopyText
                    :value="item.domain"
                    size="sm"
                    :labels="{ copyAction: `Copy ${item.domain}`, copied: 'Domain copied' }"
                  >
                    {{ item.domain }}
                  </InlineCopyText>
                  <Badge v-if="item.primary" variant="default">Primary</Badge>
                  <Badge variant="secondary">{{ item.environment }}</Badge>
                </div>
                <div class="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span class="inline-flex items-center gap-1">
                    <ShieldCheckIcon aria-hidden="true" class="size-3.5" />
                    TLS {{ item.ssl }}
                  </span>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <StatusBadge variant="outline" :color="statusColor(item.status)">
                  {{ item.status }}
                </StatusBadge>
                <Button
                  v-if="item.status !== 'Verified'"
                  type="button"
                  variant="outline"
                  size="sm"
                  :disabled="verifyingId === item.id"
                  @click="verifyDomain(item)"
                >
                  <LoaderCircleIcon
                    v-if="verifyingId === item.id"
                    aria-hidden="true"
                    class="size-3.5 animate-spin"
                  />
                  <RefreshCwIcon v-else aria-hidden="true" class="size-3.5" />
                  Verify DNS
                </Button>
                <Button
                  v-else-if="!item.primary && item.environment === 'Production'"
                  type="button"
                  variant="outline"
                  size="sm"
                  @click="setPrimary(item)"
                >
                  Set primary
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  :disabled="item.primary"
                  :aria-label="`Remove ${item.domain}`"
                  @click="requestDelete(item)"
                >
                  <Trash2Icon aria-hidden="true" class="size-4 text-muted-foreground" />
                </Button>
              </div>
            </div>

            <div
              v-if="item.status !== 'Verified'"
              class="overflow-hidden rounded-lg border bg-muted/30"
            >
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead class="w-20">Type</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Value</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow v-for="record in item.records" :key="`${record.type}-${record.name}`">
                    <TableCell class="font-mono text-xs font-medium">{{ record.type }}</TableCell>
                    <TableCell>
                      <InlineCopyText
                        :value="record.name"
                        size="xs"
                        :labels="{ copyAction: `Copy ${record.name}`, copied: 'Copied' }"
                      >
                        {{ record.name }}
                      </InlineCopyText>
                    </TableCell>
                    <TableCell>
                      <InlineCopyText
                        :value="record.value"
                        size="xs"
                        :labels="{ copyAction: `Copy ${record.value}`, copied: 'Copied' }"
                      >
                        {{ record.value }}
                      </InlineCopyText>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </li>
        </ul>
        <p v-else role="status" class="py-12 text-center text-sm text-muted-foreground">
          No custom domains configured yet. Add a domain to route traffic to your workspace.
        </p>
      </FramePanel>
      <FrameFooter aria-live="polite">
        Showing {{ domains.length }} {{ domains.length === 1 ? "domain" : "domains" }}
      </FrameFooter>
    </Frame>

    <DeleteResource
      v-model:open="deleteOpen"
      resource-type="domain"
      :resource-name="pendingDelete?.domain ?? ''"
      delete-button-text="Remove domain"
      @delete="confirmDelete"
    >
      <template #description>
        Traffic to
        <strong class="break-all font-medium text-foreground">{{ pendingDelete?.domain }}</strong>
        will stop routing to this workspace immediately.
      </template>
    </DeleteResource>
  </section>
</template>

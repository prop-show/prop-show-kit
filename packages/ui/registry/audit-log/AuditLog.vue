<script setup lang="ts">
import { computed, shallowRef } from "vue";
import {
  ActivityIcon,
  CircleCheckIcon,
  CreditCardIcon,
  GlobeIcon,
  LayersIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  TriangleAlertIcon,
  UserIcon,
  UsersIcon,
  XCircleIcon,
} from "@lucide/vue";
import { Filters, type Filter, type FilterFieldConfig } from "@/components/filters";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/components/frame";
import { InlineCopyText } from "@/components/inline-copy-text";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface AuditEvent {
  id: string;
  action: string;
  detail: string;
  actor: string;
  category: "auth" | "deployments" | "billing" | "team";
  environment: "production" | "preview" | "development";
  status: "success" | "warning" | "failed";
  timestamp: string;
  ip: string;
}

const events: AuditEvent[] = [
  {
    id: "evt_94f2a8c1",
    action: "Deployment promoted to production",
    detail: "PropShow website (main @ 8c3d19a)",
    actor: "alex@example.com",
    category: "deployments",
    environment: "production",
    status: "success",
    timestamp: "4 minutes ago",
    ip: "198.51.100.14",
  },
  {
    id: "evt_81b0e4f9",
    action: "API key expiring soon",
    detail: "Analytics reader expires in 5 days",
    actor: "system@propshow.dev",
    category: "auth",
    environment: "production",
    status: "warning",
    timestamp: "32 minutes ago",
    ip: "Internal",
  },
  {
    id: "evt_72c91d05",
    action: "Webhook delivery failed",
    detail: "POST https://hooks.example.com/deploy returned 502",
    actor: "system@propshow.dev",
    category: "deployments",
    environment: "preview",
    status: "failed",
    timestamp: "1 hour ago",
    ip: "203.0.113.42",
  },
  {
    id: "evt_60a7b2e3",
    action: "Team member invited",
    detail: "Invited taylor@example.com as Member",
    actor: "jamie@example.com",
    category: "team",
    environment: "production",
    status: "success",
    timestamp: "3 hours ago",
    ip: "198.51.100.88",
  },
  {
    id: "evt_55e4c19a",
    action: "Spend alert threshold updated",
    detail: "Monthly budget warning changed from $150 to $200",
    actor: "alex@example.com",
    category: "billing",
    environment: "production",
    status: "success",
    timestamp: "Yesterday",
    ip: "198.51.100.14",
  },
  {
    id: "evt_48d3f012",
    action: "Environment variable updated",
    detail: "Updated STRIPE_WEBHOOK_SECRET for Preview",
    actor: "sam@example.com",
    category: "deployments",
    environment: "development",
    status: "success",
    timestamp: "2 days ago",
    ip: "192.0.2.71",
  },
];

const fields: FilterFieldConfig<string>[] = [
  {
    key: "status",
    label: "Status",
    icon: CircleCheckIcon,
    type: "multiselect",
    searchable: false,
    options: [
      { value: "success", label: "Success", icon: CircleCheckIcon },
      { value: "warning", label: "Warning", icon: TriangleAlertIcon },
      { value: "failed", label: "Failed", icon: XCircleIcon },
    ],
  },
  {
    key: "category",
    label: "Category",
    icon: LayersIcon,
    type: "multiselect",
    searchable: false,
    options: [
      { value: "deployments", label: "Deployments", icon: GlobeIcon },
      { value: "auth", label: "Auth & keys", icon: ShieldCheckIcon },
      { value: "team", label: "Team", icon: UsersIcon },
      { value: "billing", label: "Billing", icon: CreditCardIcon },
    ],
  },
  {
    key: "environment",
    label: "Environment",
    icon: GlobeIcon,
    type: "select",
    searchable: false,
    options: [
      { value: "production", label: "Production" },
      { value: "preview", label: "Preview" },
      { value: "development", label: "Development" },
    ],
  },
  {
    key: "actor",
    label: "Actor",
    icon: UserIcon,
    type: "text",
    placeholder: "alex@example.com",
  },
];

const filters = shallowRef<Filter<string>[]>([
  {
    id: "default-env",
    field: "environment",
    operator: "is",
    values: ["production"],
  },
]);

function matchesFilter(event: AuditEvent, filter: Filter<string>): boolean {
  const fieldValue = String(event[filter.field as keyof AuditEvent] ?? "").toLowerCase();
  const normalizedValues = filter.values
    .map((value) => String(value).trim().toLowerCase())
    .filter(Boolean);

  if (filter.operator === "empty") return fieldValue.length === 0;
  if (filter.operator === "not_empty") return fieldValue.length > 0;
  if (normalizedValues.length === 0) return true;

  switch (filter.operator) {
    case "is":
    case "is_any_of":
    case "includes_any_of":
      return normalizedValues.includes(fieldValue);
    case "is_not":
    case "is_not_any_of":
      return !normalizedValues.includes(fieldValue);
    case "contains":
      return normalizedValues.some((value) => fieldValue.includes(value));
    case "not_contains":
      return normalizedValues.every((value) => !fieldValue.includes(value));
    case "starts_with":
      return normalizedValues.some((value) => fieldValue.startsWith(value));
    case "ends_with":
      return normalizedValues.some((value) => fieldValue.endsWith(value));
    default:
      return normalizedValues.includes(fieldValue);
  }
}

const filteredEvents = computed(() =>
  events.filter((event) => filters.value.every((filter) => matchesFilter(event, filter))),
);

function resetFilters() {
  filters.value = [];
}

function statusColor(status: AuditEvent["status"]) {
  if (status === "success") return "green";
  if (status === "warning") return "orange";
  return "red";
}

function statusLabel(status: AuditEvent["status"]) {
  if (status === "success") return "Success";
  if (status === "warning") return "Warning";
  return "Failed";
}
</script>

<template>
  <section aria-label="Audit log" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Audit log</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Inspect workspace activity across deployments, permissions, and billing.
        </p>
      </div>
      <Button v-if="filters.length" type="button" variant="outline" size="sm" @click="resetFilters">
        <RotateCcwIcon aria-hidden="true" class="size-3.5" />
        Reset filters
      </Button>
    </header>

    <Frame>
      <FrameHeader class="min-w-0 gap-3">
        <div>
          <FrameTitle class="flex items-center gap-2">
            <ActivityIcon aria-hidden="true" class="size-4" />
            Recent events
          </FrameTitle>
          <FrameDescription>Filter by status, category, environment, or actor.</FrameDescription>
        </div>
        <Filters v-model="filters" :fields="fields" :show-search-input="false" />
      </FrameHeader>
      <FramePanel class="py-0">
        <ul v-if="filteredEvents.length" aria-label="Audit events" class="divide-y divide-border">
          <li
            v-for="event in filteredEvents"
            :key="event.id"
            class="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between"
          >
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <p class="text-sm font-medium">{{ event.action }}</p>
                <Badge variant="secondary" class="capitalize">{{ event.environment }}</Badge>
              </div>
              <p class="text-xs text-muted-foreground [overflow-wrap:anywhere]">
                {{ event.detail }}
              </p>
              <div
                class="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs text-muted-foreground"
              >
                <span class="break-all">{{ event.actor }}</span>
                <span>{{ event.ip }}</span>
                <InlineCopyText
                  :value="event.id"
                  size="xs"
                  :labels="{ copyAction: `Copy event ID ${event.id}`, copied: 'Event ID copied' }"
                >
                  {{ event.id }}
                </InlineCopyText>
              </div>
            </div>

            <div class="flex items-center justify-between gap-3 sm:shrink-0 sm:justify-end">
              <span class="text-xs text-muted-foreground">{{ event.timestamp }}</span>
              <StatusBadge variant="outline" :color="statusColor(event.status)">
                {{ statusLabel(event.status) }}
              </StatusBadge>
            </div>
          </li>
        </ul>
        <div v-else role="status" class="space-y-3 py-12 text-center">
          <p class="text-sm text-muted-foreground">No audit events match the active filters.</p>
          <Button type="button" variant="outline" size="sm" @click="resetFilters">
            Clear all filters
          </Button>
        </div>
      </FramePanel>
      <FrameFooter aria-live="polite">
        Showing {{ filteredEvents.length }} of {{ events.length }} events
      </FrameFooter>
    </Frame>
  </section>
</template>

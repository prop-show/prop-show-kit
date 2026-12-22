<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import {
  BellIcon,
  CheckCheckIcon,
  CreditCardIcon,
  RocketIcon,
  ShieldAlertIcon,
  UsersIcon,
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
import { InlineTip } from "@/components/inline-tip";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  category: "deployments" | "security" | "billing" | "team";
  severity: "info" | "warning" | "critical";
  time: string;
  read: boolean;
  actionLabel?: string;
}

const notifications = ref<NotificationItem[]>([
  {
    id: "ntf-1",
    title: "Production deployment failed",
    detail: "Build dpl_7a03c8f exited with typecheck error on chore/deps.",
    category: "deployments",
    severity: "critical",
    time: "8 minutes ago",
    read: false,
    actionLabel: "Inspect build",
  },
  {
    id: "ntf-2",
    title: "API key expiring in 5 days",
    detail: "Analytics reader (pk_live_4b9e…7d04) will expire on Dec 16.",
    category: "security",
    severity: "warning",
    time: "42 minutes ago",
    read: false,
    actionLabel: "Rotate key",
  },
  {
    id: "ntf-3",
    title: "New team invite accepted",
    detail: "taylor@example.com joined the workspace as Developer.",
    category: "team",
    severity: "info",
    time: "3 hours ago",
    read: true,
  },
  {
    id: "ntf-4",
    title: "Monthly spend crossed 80% threshold",
    detail: "Current spend is $164 against your $200 alert limit.",
    category: "billing",
    severity: "warning",
    time: "Yesterday",
    read: false,
    actionLabel: "Review usage",
  },
]);

const viewTab = shallowRef<"all" | "unread">("all");
const activeFilters = shallowRef<Filter<string>[]>([]);
const notice = shallowRef("");

const fields: FilterFieldConfig<string>[] = [
  {
    key: "category",
    label: "Category",
    icon: BellIcon,
    type: "multiselect",
    searchable: false,
    options: [
      { value: "deployments", label: "Deployments", icon: RocketIcon },
      { value: "security", label: "Security", icon: ShieldAlertIcon },
      { value: "billing", label: "Billing", icon: CreditCardIcon },
      { value: "team", label: "Team", icon: UsersIcon },
    ],
  },
  {
    key: "severity",
    label: "Severity",
    icon: ShieldAlertIcon,
    type: "select",
    searchable: false,
    options: [
      { value: "critical", label: "Critical" },
      { value: "warning", label: "Warning" },
      { value: "info", label: "Info" },
    ],
  },
];

const unreadCount = computed(() => notifications.value.filter((item) => !item.read).length);

const visibleNotifications = computed(() =>
  notifications.value.filter((item) => {
    if (viewTab.value === "unread" && item.read) return false;
    return activeFilters.value.every((filter) => {
      if (!filter.values.length) return true;
      const value = item[filter.field as keyof NotificationItem];
      if (typeof value !== "string") return true;
      if (filter.operator === "is_not" || filter.operator === "is_not_any_of") {
        return !filter.values.includes(value);
      }
      return filter.values.includes(value);
    });
  }),
);

function markRead(item: NotificationItem) {
  item.read = true;
}

function markAllRead() {
  for (const item of notifications.value) {
    item.read = true;
  }
  notice.value = "Marked all notifications as read.";
}

function triggerAction(item: NotificationItem) {
  item.read = true;
  notice.value = `Triggered "${item.actionLabel}" for "${item.title}" in this preview.`;
}

function severityColor(severity: NotificationItem["severity"]) {
  if (severity === "critical") return "red";
  if (severity === "warning") return "orange";
  return "blue";
}
</script>

<template>
  <section aria-label="Notification center" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Inbox</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Notifications</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Triage deployment incidents, expiring credentials, and billing warnings in one stream.
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        :disabled="unreadCount === 0"
        @click="markAllRead"
      >
        <CheckCheckIcon aria-hidden="true" class="size-3.5" />
        Mark all read
      </Button>
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Tabs v-model="viewTab">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">Unread ({{ unreadCount }})</TabsTrigger>
        </TabsList>
      </Tabs>
      <Filters v-model:filters="activeFilters" :fields="fields" />
    </div>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <BellIcon aria-hidden="true" class="size-4 text-muted-foreground" />
          Activity inbox
        </FrameTitle>
        <FrameDescription>
          {{ unreadCount }} unread {{ unreadCount === 1 ? "notification" : "notifications" }}.
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul
          v-if="visibleNotifications.length"
          aria-label="Notifications list"
          class="divide-y divide-border"
        >
          <li
            v-for="item in visibleNotifications"
            :key="item.id"
            class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span
                  v-if="!item.read"
                  aria-label="Unread"
                  class="size-2 shrink-0 rounded-full bg-primary"
                />
                <p class="text-sm font-medium" :class="item.read && 'text-muted-foreground'">
                  {{ item.title }}
                </p>
                <Badge variant="secondary">{{ item.category }}</Badge>
                <StatusBadge variant="outline" :color="severityColor(item.severity)">
                  {{ item.severity }}
                </StatusBadge>
              </div>
              <p class="text-xs text-muted-foreground">{{ item.detail }} · {{ item.time }}</p>
            </div>

            <div class="flex items-center gap-2 sm:shrink-0">
              <Button
                v-if="item.actionLabel"
                type="button"
                variant="outline"
                size="sm"
                @click="triggerAction(item)"
              >
                {{ item.actionLabel }}
              </Button>
              <Button
                v-if="!item.read"
                type="button"
                variant="ghost"
                size="sm"
                @click="markRead(item)"
              >
                Mark read
              </Button>
            </div>
          </li>
        </ul>
        <p v-else role="status" class="py-12 text-center text-sm text-muted-foreground">
          You're all caught up—no notifications match this view.
        </p>
      </FramePanel>
      <FrameFooter aria-live="polite">
        Showing {{ visibleNotifications.length }} of {{ notifications.length }} notifications
      </FrameFooter>
    </Frame>
  </section>
</template>

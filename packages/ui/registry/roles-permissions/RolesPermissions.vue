<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { ShieldCheckIcon, Trash2Icon } from "@lucide/vue";
import { DeleteResource } from "@/components/delete-resource";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/components/frame";
import { InlineTip } from "@/components/inline-tip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import CreateRoleDialog from "./CreateRoleDialog.vue";

type PermissionKey = "read" | "write" | "admin";

interface ResourceRow {
  key: string;
  label: string;
  description: string;
}

interface RoleItem {
  id: string;
  name: string;
  description: string;
  members: number;
  builtIn: boolean;
  permissions: Record<string, Record<PermissionKey, boolean>>;
}

const resources: ResourceRow[] = [
  {
    key: "deployments",
    label: "Deployments",
    description: "Trigger builds and roll back releases.",
  },
  { key: "env", label: "Environment variables", description: "Reveal, add, and rotate secrets." },
  { key: "team", label: "Team & roles", description: "Invite members and edit workspace roles." },
  {
    key: "billing",
    label: "Billing & invoices",
    description: "Switch plans and manage spend limits.",
  },
];

const roles = ref<RoleItem[]>([
  {
    id: "role-owner",
    name: "Owner",
    description: "Full administrative access across all workspace resources.",
    members: 1,
    builtIn: true,
    permissions: {
      deployments: { read: true, write: true, admin: true },
      env: { read: true, write: true, admin: true },
      team: { read: true, write: true, admin: true },
      billing: { read: true, write: true, admin: true },
    },
  },
  {
    id: "role-developer",
    name: "Developer",
    description: "Can deploy builds and manage environment variables.",
    members: 6,
    builtIn: true,
    permissions: {
      deployments: { read: true, write: true, admin: false },
      env: { read: true, write: true, admin: false },
      team: { read: true, write: false, admin: false },
      billing: { read: true, write: false, admin: false },
    },
  },
  {
    id: "role-viewer",
    name: "Viewer",
    description: "Read-only access to deployments and audit activity.",
    members: 3,
    builtIn: false,
    permissions: {
      deployments: { read: true, write: false, admin: false },
      env: { read: false, write: false, admin: false },
      team: { read: true, write: false, admin: false },
      billing: { read: false, write: false, admin: false },
    },
  },
]);

const selectedRoleId = shallowRef("role-developer");
const pendingDelete = shallowRef<RoleItem | null>(null);
const deleteOpen = shallowRef(false);
const notice = shallowRef("");

const selectedRole = computed(
  () => roles.value.find((role) => role.id === selectedRoleId.value) ?? roles.value[0],
);

const existingNames = computed(() => roles.value.map((role) => role.name));

function handleCreate(payload: { name: string; description: string }) {
  const created: RoleItem = {
    id: `role-${Date.now()}`,
    name: payload.name,
    description: payload.description,
    members: 0,
    builtIn: false,
    permissions: {
      deployments: { read: true, write: false, admin: false },
      env: { read: false, write: false, admin: false },
      team: { read: true, write: false, admin: false },
      billing: { read: false, write: false, admin: false },
    },
  };
  roles.value.push(created);
  selectedRoleId.value = created.id;
  notice.value = `Created role "${created.name}". Adjust its permissions below.`;
}

function togglePermission(
  role: RoleItem,
  resourceKey: string,
  level: PermissionKey,
  checked: boolean | "indeterminate",
) {
  if (role.builtIn && role.id === "role-owner") return;
  const entry = role.permissions[resourceKey];
  if (!entry) return;
  entry[level] = checked === true;
  notice.value = `Updated ${resourceKey} (${level}) permission for ${role.name}.`;
}

function requestDelete(role: RoleItem) {
  pendingDelete.value = role;
  deleteOpen.value = true;
}

function confirmDelete() {
  if (!pendingDelete.value) return;
  const removed = pendingDelete.value;
  roles.value = roles.value.filter((role) => role.id !== removed.id);
  if (selectedRoleId.value === removed.id) {
    selectedRoleId.value = roles.value[0]?.id ?? "";
  }
  deleteOpen.value = false;
  pendingDelete.value = null;
  notice.value = `Deleted role "${removed.name}" from this preview.`;
}
</script>

<template>
  <section aria-label="Roles and permissions" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Roles &amp; permissions</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Manage built-in and custom roles with granular access across workspace resources.
        </p>
      </div>
      <CreateRoleDialog :existing-names="existingNames" @create="handleCreate" />
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <div class="grid gap-4 lg:grid-cols-[260px_1fr]">
      <Frame>
        <FrameHeader>
          <FrameTitle>Roles</FrameTitle>
          <FrameDescription>{{ roles.length }} workspace roles</FrameDescription>
        </FrameHeader>
        <FramePanel class="p-2">
          <ul aria-label="Workspace roles" class="space-y-1">
            <li v-for="role in roles" :key="role.id">
              <button
                type="button"
                class="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors"
                :class="
                  selectedRole?.id === role.id
                    ? 'bg-accent font-medium text-accent-foreground'
                    : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                "
                @click="selectedRoleId = role.id"
              >
                <span class="truncate">{{ role.name }}</span>
                <Badge variant="secondary">{{ role.members }}</Badge>
              </button>
            </li>
          </ul>
        </FramePanel>
      </Frame>

      <Frame v-if="selectedRole">
        <FrameHeader class="flex flex-row items-start justify-between gap-4">
          <div>
            <FrameTitle class="flex items-center gap-2">
              <ShieldCheckIcon aria-hidden="true" class="size-4 text-muted-foreground" />
              {{ selectedRole.name }}
              <Badge v-if="selectedRole.builtIn" variant="outline">Built-in</Badge>
            </FrameTitle>
            <FrameDescription>{{ selectedRole.description }}</FrameDescription>
          </div>
          <Button
            v-if="!selectedRole.builtIn"
            type="button"
            variant="ghost"
            size="icon-sm"
            :aria-label="`Delete ${selectedRole.name}`"
            @click="requestDelete(selectedRole)"
          >
            <Trash2Icon aria-hidden="true" class="size-4 text-muted-foreground" />
          </Button>
        </FrameHeader>
        <FramePanel class="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Resource</TableHead>
                <TableHead class="w-20 text-center">Read</TableHead>
                <TableHead class="w-20 text-center">Write</TableHead>
                <TableHead class="w-20 text-center">Admin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="resource in resources" :key="resource.key">
                <TableCell>
                  <p class="text-sm font-medium">{{ resource.label }}</p>
                  <p class="text-xs text-muted-foreground">{{ resource.description }}</p>
                </TableCell>
                <TableCell
                  v-for="level in ['read', 'write', 'admin'] as const"
                  :key="level"
                  class="text-center"
                >
                  <div class="flex justify-center">
                    <Checkbox
                      :model-value="selectedRole.permissions[resource.key]?.[level] ?? false"
                      :disabled="selectedRole.id === 'role-owner'"
                      :aria-label="`${selectedRole.name} ${resource.label} ${level}`"
                      @update:model-value="
                        togglePermission(selectedRole, resource.key, level, $event)
                      "
                    />
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </FramePanel>
        <FrameFooter>
          {{ selectedRole.members }}
          {{ selectedRole.members === 1 ? "member" : "members" }} assigned
        </FrameFooter>
      </Frame>
    </div>

    <DeleteResource
      v-model:open="deleteOpen"
      resource-type="role"
      :resource-name="pendingDelete?.name ?? ''"
      delete-button-text="Delete role"
      @delete="confirmDelete"
    >
      <template #description>
        Members assigned to
        <strong class="font-medium text-foreground">{{ pendingDelete?.name }}</strong>
        will fall back to default Viewer permissions.
      </template>
    </DeleteResource>
  </section>
</template>

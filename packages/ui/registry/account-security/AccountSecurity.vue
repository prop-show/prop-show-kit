<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { KeyRoundIcon, LaptopIcon, LogOutIcon, ShieldCheckIcon, SmartphoneIcon } from "@lucide/vue";
import { Copy } from "@/components/copy";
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
import { LayerDialog } from "@/components/layer-dialog";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PinInput, PinInputGroup, PinInputSlot } from "@/components/ui/pin-input";

interface SessionItem {
  id: string;
  device: string;
  location: string;
  ip: string;
  lastActive: string;
  current: boolean;
  mobile?: boolean;
}

const currentPassword = shallowRef("");
const newPassword = shallowRef("");
const twoFactorEnabled = shallowRef(true);
const setupOpen = shallowRef(false);
const otpCode = ref<string[]>([]);
const notice = shallowRef("");

const recoveryCodes = ["PSKT-4821-90FA", "PSKT-7319-B4C2", "PSKT-1950-E8D1", "PSKT-6042-A7F3"];

const sessions = ref<SessionItem[]>([
  {
    id: "sess-1",
    device: "Chrome on macOS",
    location: "San Francisco, US",
    ip: "198.51.100.14",
    lastActive: "Active now",
    current: true,
  },
  {
    id: "sess-2",
    device: "Safari on iOS",
    location: "San Francisco, US",
    ip: "198.51.100.22",
    lastActive: "2 hours ago",
    current: false,
    mobile: true,
  },
  {
    id: "sess-3",
    device: "Firefox on Ubuntu",
    location: "Frankfurt, DE",
    ip: "203.0.113.81",
    lastActive: "3 days ago",
    current: false,
  },
]);

const canUpdatePassword = computed(
  () => currentPassword.value.length >= 6 && newPassword.value.length >= 8,
);

const canVerifyOtp = computed(() => otpCode.value.filter(Boolean).length === 6);
const otherSessionCount = computed(() => sessions.value.filter((item) => !item.current).length);

function updatePassword() {
  if (!canUpdatePassword.value) return;
  currentPassword.value = "";
  newPassword.value = "";
  notice.value = "Password updated for this preview session.";
}

function verifyTwoFactor() {
  if (!canVerifyOtp.value) return;
  twoFactorEnabled.value = true;
  setupOpen.value = false;
  otpCode.value = [];
  notice.value = "Two-factor authentication verified and enabled.";
}

function disableTwoFactor() {
  twoFactorEnabled.value = false;
  notice.value = "Two-factor authentication disabled for this preview.";
}

function revokeSession(session: SessionItem) {
  sessions.value = sessions.value.filter((item) => item.id !== session.id);
  notice.value = `Signed out ${session.device} (${session.ip}).`;
}

function revokeAllOthers() {
  sessions.value = sessions.value.filter((item) => item.current);
  notice.value = "Signed out all other active sessions.";
}
</script>

<template>
  <section aria-label="Account security" class="w-full max-w-5xl min-w-0 space-y-6">
    <header>
      <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Account</p>
      <h2 class="mt-2 text-2xl font-semibold tracking-tight">Security &amp; sessions</h2>
      <p class="mt-1 text-sm text-muted-foreground">
        Manage your password, two-factor authentication recovery codes, and active devices.
      </p>
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <div class="grid gap-6 lg:grid-cols-2">
      <Frame>
        <FrameHeader>
          <FrameTitle class="flex items-center gap-2">
            <KeyRoundIcon aria-hidden="true" class="size-4 text-muted-foreground" />
            Password
          </FrameTitle>
          <FrameDescription
            >Use at least 8 characters that you do not reuse elsewhere.</FrameDescription
          >
        </FrameHeader>
        <FramePanel>
          <form class="space-y-4" @submit.prevent="updatePassword">
            <div class="space-y-2">
              <Label for="sec-current-password">Current password</Label>
              <Input
                id="sec-current-password"
                v-model="currentPassword"
                type="password"
                placeholder="Enter current password"
              />
            </div>
            <div class="space-y-2">
              <Label for="sec-new-password">New password</Label>
              <Input
                id="sec-new-password"
                v-model="newPassword"
                type="password"
                placeholder="At least 8 characters"
              />
            </div>
            <Button type="submit" :disabled="!canUpdatePassword">Update password</Button>
          </form>
        </FramePanel>
      </Frame>

      <Frame>
        <FrameHeader class="flex flex-row items-start justify-between gap-3">
          <div>
            <FrameTitle class="flex items-center gap-2">
              <ShieldCheckIcon aria-hidden="true" class="size-4 text-muted-foreground" />
              Two-factor authentication
            </FrameTitle>
            <FrameDescription>Protect sign-in with an authenticator app code.</FrameDescription>
          </div>
          <StatusBadge variant="outline" :color="twoFactorEnabled ? 'green' : 'orange'">
            {{ twoFactorEnabled ? "Enabled" : "Disabled" }}
          </StatusBadge>
        </FrameHeader>
        <FramePanel class="space-y-4">
          <div v-if="twoFactorEnabled" class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <p class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Recovery codes
              </p>
              <Copy
                :content="recoveryCodes.join('\n')"
                variant="outline"
                size="sm"
                :labels="{ copy: 'Copy all', copied: 'Copied' }"
              />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div
                v-for="code in recoveryCodes"
                :key="code"
                class="rounded-md border bg-muted/40 px-2.5 py-1.5"
              >
                <InlineCopyText
                  :value="code"
                  size="xs"
                  :labels="{ copyAction: `Copy ${code}`, copied: 'Copied' }"
                >
                  {{ code }}
                </InlineCopyText>
              </div>
            </div>
            <Button type="button" variant="outline" size="sm" @click="disableTwoFactor">
              Disable 2FA
            </Button>
          </div>

          <div v-else class="space-y-3">
            <p class="text-sm text-muted-foreground">
              Add an authenticator app to require a 6-digit verification code on every new device.
            </p>
            <LayerDialog
              v-model:open="setupOpen"
              title="Enable two-factor authentication"
              description="Enter the 6-digit code from your authenticator app to confirm setup."
              action-label="Verify & enable"
              :action-disabled="!canVerifyOtp"
              @action="verifyTwoFactor"
            >
              <template #trigger>
                <Button type="button">Set up authenticator</Button>
              </template>

              <div class="space-y-4">
                <div class="rounded-lg border bg-muted/40 p-3 text-xs text-muted-foreground">
                  Manual key:
                  <InlineCopyText value="JBSW Y3DP EHPK 3PXP" size="xs">
                    JBSW Y3DP EHPK 3PXP
                  </InlineCopyText>
                </div>
                <div class="space-y-2">
                  <Label>Verification code</Label>
                  <PinInput v-model="otpCode" placeholder="○">
                    <PinInputGroup>
                      <PinInputSlot v-for="index in 6" :key="index" :index="index - 1" />
                    </PinInputGroup>
                  </PinInput>
                </div>
              </div>
            </LayerDialog>
          </div>
        </FramePanel>
      </Frame>
    </div>

    <Frame>
      <FrameHeader class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <FrameTitle>Active sessions</FrameTitle>
          <FrameDescription>Devices currently signed in to your account.</FrameDescription>
        </div>
        <Button
          v-if="otherSessionCount > 0"
          type="button"
          variant="outline"
          size="sm"
          @click="revokeAllOthers"
        >
          <LogOutIcon aria-hidden="true" class="size-3.5" />
          Sign out other sessions
        </Button>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul aria-label="Active sessions list" class="divide-y divide-border">
          <li
            v-for="session in sessions"
            :key="session.id"
            class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="flex items-start gap-3">
              <component
                :is="session.mobile ? SmartphoneIcon : LaptopIcon"
                aria-hidden="true"
                class="mt-0.5 size-4 shrink-0 text-muted-foreground"
              />
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <p class="text-sm font-medium">{{ session.device }}</p>
                  <Badge v-if="session.current" variant="secondary">Current session</Badge>
                </div>
                <p class="text-xs text-muted-foreground">
                  {{ session.location }} · {{ session.ip }} · {{ session.lastActive }}
                </p>
              </div>
            </div>

            <Button
              v-if="!session.current"
              type="button"
              variant="ghost"
              size="sm"
              @click="revokeSession(session)"
            >
              Revoke
            </Button>
          </li>
        </ul>
      </FramePanel>
      <FrameFooter aria-live="polite">
        {{ sessions.length }} active {{ sessions.length === 1 ? "session" : "sessions" }}
      </FrameFooter>
    </Frame>
  </section>
</template>

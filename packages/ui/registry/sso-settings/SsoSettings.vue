<script setup lang="ts">
import { computed, shallowRef } from "vue";
import { Building2Icon, LoaderCircleIcon, ShieldCheckIcon } from "@lucide/vue";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const provider = shallowRef<"Okta" | "Entra ID" | "Google Workspace" | "Custom SAML">("Okta");
const domain = shallowRef("acme.example.com");
const metadataUrl = shallowRef("https://acme.okta.com/app/exk91a2b3c/sso/saml/metadata");
const enforceSso = shallowRef(false);
const jitProvisioning = shallowRef(true);
const status = shallowRef<"Connected" | "Unverified">("Connected");
const testing = shallowRef(false);
const notice = shallowRef("");

const acsUrl = "https://auth.propshow.dev/saml/acs/ws_acme_01";
const entityId = "https://auth.propshow.dev/saml/metadata/ws_acme_01";

const canSave = computed(() => !!domain.value.trim() && !!metadataUrl.value.trim());

function saveConfig() {
  if (!canSave.value) return;
  status.value = "Connected";
  notice.value = `Saved ${provider.value} SAML configuration for ${domain.value.trim()}.`;
}

function testConnection() {
  if (testing.value) return;
  testing.value = true;
  setTimeout(() => {
    testing.value = false;
    status.value = "Connected";
    notice.value = `Simulated SAML handshake with ${provider.value} succeeded (valid X.509 signature).`;
  }, 450);
}
</script>

<template>
  <section aria-label="SSO settings" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Enterprise
        </p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">SAML SSO</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Connect your identity provider so workspace members sign in with corporate credentials.
        </p>
      </div>
      <StatusBadge variant="outline" :color="status === 'Connected' ? 'green' : 'orange'">
        {{ status }}
      </StatusBadge>
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <ShieldCheckIcon aria-hidden="true" class="size-4 text-muted-foreground" />
          Service provider details
        </FrameTitle>
        <FrameDescription>
          Copy these values into your identity provider's SAML 2.0 application configuration.
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="grid gap-4 sm:grid-cols-2">
        <div class="space-y-1.5 rounded-lg border bg-muted/30 p-3">
          <p class="text-xs font-medium text-muted-foreground">ACS URL (Reply URL)</p>
          <InlineCopyText
            :value="acsUrl"
            size="xs"
            :labels="{ copyAction: 'Copy ACS URL', copied: 'ACS URL copied' }"
          >
            {{ acsUrl }}
          </InlineCopyText>
        </div>
        <div class="space-y-1.5 rounded-lg border bg-muted/30 p-3">
          <p class="text-xs font-medium text-muted-foreground">SP Entity ID</p>
          <InlineCopyText
            :value="entityId"
            size="xs"
            :labels="{ copyAction: 'Copy Entity ID', copied: 'Entity ID copied' }"
          >
            {{ entityId }}
          </InlineCopyText>
        </div>
      </FramePanel>
    </Frame>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <Building2Icon aria-hidden="true" class="size-4 text-muted-foreground" />
          Identity provider configuration
        </FrameTitle>
        <FrameDescription>
          Provide your IdP metadata URL and choose sign-in enforcement rules.
        </FrameDescription>
      </FrameHeader>
      <FramePanel>
        <form class="space-y-5" @submit.prevent="saveConfig">
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="space-y-2">
              <Label for="sso-provider">Identity provider</Label>
              <Select v-model="provider">
                <SelectTrigger id="sso-provider" class="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Okta">Okta</SelectItem>
                  <SelectItem value="Entra ID">Microsoft Entra ID</SelectItem>
                  <SelectItem value="Google Workspace">Google Workspace</SelectItem>
                  <SelectItem value="Custom SAML">Custom SAML 2.0</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div class="space-y-2">
              <Label for="sso-domain">Verified domain</Label>
              <Input id="sso-domain" v-model="domain" placeholder="acme.example.com" />
            </div>
          </div>

          <div class="space-y-2">
            <Label for="sso-metadata">IdP Metadata XML URL</Label>
            <Input
              id="sso-metadata"
              v-model="metadataUrl"
              type="url"
              placeholder="https://idp.example.com/metadata.xml"
            />
          </div>

          <div class="space-y-3">
            <div class="flex items-center justify-between gap-4 rounded-lg border p-3.5">
              <div class="space-y-0.5">
                <Label for="sso-enforce">Enforce SAML SSO</Label>
                <p class="text-xs text-muted-foreground">
                  Require all non-owner members to authenticate through {{ provider }}.
                </p>
              </div>
              <Switch id="sso-enforce" v-model="enforceSso" />
            </div>

            <div class="flex items-center justify-between gap-4 rounded-lg border p-3.5">
              <div class="space-y-0.5">
                <Label for="sso-jit">Just-in-time provisioning</Label>
                <p class="text-xs text-muted-foreground">
                  Automatically create Viewer accounts on first successful SAML sign-in.
                </p>
              </div>
              <Switch id="sso-jit" v-model="jitProvisioning" />
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <Button type="submit" :disabled="!canSave">Save SSO settings</Button>
            <Button
              type="button"
              variant="outline"
              :disabled="testing || !canSave"
              @click="testConnection"
            >
              <LoaderCircleIcon v-if="testing" aria-hidden="true" class="size-4 animate-spin" />
              Test connection
            </Button>
          </div>
        </form>
      </FramePanel>
      <FrameFooter>
        {{
          enforceSso
            ? "Password sign-in disabled for members."
            : "Password and SSO sign-in both allowed."
        }}
      </FrameFooter>
    </Frame>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { ArrowLeftIcon, ArrowRightIcon, CheckCircle2Icon, SparklesIcon } from "@lucide/vue";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const step = shallowRef(1);
const completed = shallowRef(false);

const workspaceName = shallowRef("Acme Cloud");
const slug = shallowRef("acme-cloud");
const region = shallowRef("us-east-1");
const template = shallowRef<"saas" | "docs" | "api">("saas");
const inviteInput = shallowRef("");
const invites = ref<string[]>(["jamie@example.com"]);
const notice = shallowRef("");

const templates = [
  { id: "saas", label: "SaaS Console", detail: "Auth, billing, team directory, and audit logs." },
  {
    id: "docs",
    label: "Docs & Registry",
    detail: "Content site, live previews, and JSON registry.",
  },
  { id: "api", label: "Edge API Service", detail: "API keys, rate limits, and webhook delivery." },
] as const;

const progressPercent = computed(() =>
  completed.value ? 100 : Math.round((step.value / 3) * 100),
);
const canProceedStep1 = computed(() => !!workspaceName.value.trim() && !!slug.value.trim());

function addInvite() {
  const email = inviteInput.value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
  if (!invites.value.includes(email)) {
    invites.value.push(email);
  }
  inviteInput.value = "";
}

function removeInvite(email: string) {
  invites.value = invites.value.filter((item) => item !== email);
}

function finishWizard() {
  completed.value = true;
  notice.value = `Workspace "${workspaceName.value.trim()}" (${region.value}) is ready in this preview.`;
}

function resetWizard() {
  completed.value = false;
  step.value = 1;
  notice.value = "";
}
</script>

<template>
  <section aria-label="Onboarding wizard" class="w-full max-w-3xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Setup</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Create your workspace</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Configure defaults in three quick steps. You can change any of these later.
        </p>
      </div>
      <StatusBadge variant="outline" :color="completed ? 'green' : 'blue'">
        {{ completed ? "Completed" : `Step ${step} of 3` }}
      </StatusBadge>
    </header>

    <Progress :model-value="progressPercent" />

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <CheckCircle2Icon v-if="completed" aria-hidden="true" class="size-4 text-emerald-500" />
          <SparklesIcon v-else aria-hidden="true" class="size-4 text-muted-foreground" />
          <template v-if="completed">Workspace summary</template>
          <template v-else-if="step === 1">Workspace identity</template>
          <template v-else-if="step === 2">Region &amp; starter template</template>
          <template v-else>Invite teammates</template>
        </FrameTitle>
        <FrameDescription>
          <template v-if="completed">
            Review the initial setup before opening your dashboard.
          </template>
          <template v-else-if="step === 1">
            Pick a display name and URL slug for your team.
          </template>
          <template v-else-if="step === 2">
            Choose where deployments run by default and a starter blueprint.
          </template>
          <template v-else>
            Optional—invite collaborators now or skip and add them later.
          </template>
        </FrameDescription>
      </FrameHeader>

      <FramePanel class="space-y-4">
        <template v-if="completed">
          <dl class="grid gap-3 text-sm sm:grid-cols-2">
            <div class="rounded-lg border bg-muted/30 p-3">
              <dt class="text-xs text-muted-foreground">Workspace</dt>
              <dd class="mt-1 font-medium">{{ workspaceName }} ({{ slug }})</dd>
            </div>
            <div class="rounded-lg border bg-muted/30 p-3">
              <dt class="text-xs text-muted-foreground">Region &amp; blueprint</dt>
              <dd class="mt-1 font-medium">{{ region }} · {{ template }}</dd>
            </div>
          </dl>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-xs text-muted-foreground">Pending invites:</span>
            <Badge v-for="email in invites" :key="email" variant="secondary">{{ email }}</Badge>
            <span v-if="!invites.length" class="text-xs text-muted-foreground">None</span>
          </div>
        </template>

        <template v-else-if="step === 1">
          <div class="space-y-2">
            <Label for="ob-name">Workspace name</Label>
            <Input id="ob-name" v-model="workspaceName" placeholder="Acme Cloud" />
          </div>
          <div class="space-y-2">
            <Label for="ob-slug">Workspace URL slug</Label>
            <Input id="ob-slug" v-model="slug" placeholder="acme-cloud" />
          </div>
        </template>

        <template v-else-if="step === 2">
          <div class="space-y-2">
            <Label for="ob-region">Primary region</Label>
            <Select v-model="region">
              <SelectTrigger id="ob-region" class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="us-east-1">US East (N. Virginia)</SelectItem>
                <SelectItem value="eu-central-1">EU Central (Frankfurt)</SelectItem>
                <SelectItem value="ap-northeast-1">Asia Pacific (Tokyo)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="space-y-2">
            <Label>Starter blueprint</Label>
            <RadioGroup v-model="template" class="grid gap-2">
              <label
                v-for="item in templates"
                :key="item.id"
                class="flex cursor-pointer items-start gap-3 rounded-lg border p-3 hover:bg-muted/40"
              >
                <RadioGroupItem :value="item.id" class="mt-0.5" />
                <div>
                  <p class="text-sm font-medium">{{ item.label }}</p>
                  <p class="text-xs text-muted-foreground">{{ item.detail }}</p>
                </div>
              </label>
            </RadioGroup>
          </div>
        </template>

        <template v-else>
          <form class="flex gap-2" @submit.prevent="addInvite">
            <Input
              v-model="inviteInput"
              type="email"
              placeholder="teammate@example.com"
              aria-label="Teammate email"
            />
            <Button type="submit" variant="outline">Add</Button>
          </form>

          <div v-if="invites.length" class="flex flex-wrap gap-2">
            <Badge v-for="email in invites" :key="email" variant="secondary" class="gap-1.5 pr-1.5">
              {{ email }}
              <button
                type="button"
                class="rounded-sm px-1 text-muted-foreground hover:text-foreground"
                :aria-label="`Remove ${email}`"
                @click="removeInvite(email)"
              >
                ×
              </button>
            </Badge>
          </div>
          <p v-else class="text-xs text-muted-foreground">No invitations queued.</p>
        </template>
      </FramePanel>

      <FrameFooter class="flex items-center justify-between gap-2">
        <template v-if="completed">
          <span class="text-xs text-muted-foreground">Setup complete</span>
          <Button type="button" variant="outline" size="sm" @click="resetWizard">
            Start over
          </Button>
        </template>
        <template v-else>
          <Button type="button" variant="ghost" size="sm" :disabled="step === 1" @click="step -= 1">
            <ArrowLeftIcon aria-hidden="true" class="size-3.5" />
            Back
          </Button>
          <div class="flex items-center gap-2">
            <Button v-if="step === 3" type="button" variant="ghost" size="sm" @click="finishWizard">
              Skip
            </Button>
            <Button
              v-if="step < 3"
              type="button"
              size="sm"
              :disabled="step === 1 && !canProceedStep1"
              @click="step += 1"
            >
              Continue
              <ArrowRightIcon aria-hidden="true" class="size-3.5" />
            </Button>
            <Button v-else type="button" size="sm" @click="finishWizard"> Launch workspace </Button>
          </div>
        </template>
      </FrameFooter>
    </Frame>
  </section>
</template>

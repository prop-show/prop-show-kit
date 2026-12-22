<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { CpuIcon, GaugeIcon, KeyRoundIcon, SparklesIcon } from "@lucide/vue";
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
import { Slider } from "@/components/slider";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

interface ProviderRoute {
  id: string;
  provider: string;
  model: string;
  keyHint: string;
  tokensUsed: string;
  spend: number;
  enabled: boolean;
}

const defaultModel = shallowRef("gemini-2.5-pro");
const monthlyBudget = ref<number[]>([300]);
const fallbackEnabled = shallowRef(true);
const notice = shallowRef("");

const providers = ref<ProviderRoute[]>([
  {
    id: "ai-google",
    provider: "Google Gemini",
    model: "gemini-2.5-pro",
    keyHint: "AIzaSy…94f2",
    tokensUsed: "18.4M tokens",
    spend: 112,
    enabled: true,
  },
  {
    id: "ai-anthropic",
    provider: "Anthropic",
    model: "claude-sonnet-4",
    keyHint: "sk-ant-…81b0",
    tokensUsed: "9.2M tokens",
    spend: 84,
    enabled: true,
  },
  {
    id: "ai-openai",
    provider: "OpenAI",
    model: "gpt-4.1-mini",
    keyHint: "sk-proj-…3c7a",
    tokensUsed: "4.1M tokens",
    spend: 26,
    enabled: false,
  },
]);

const totalSpend = computed(() => providers.value.reduce((sum, item) => sum + item.spend, 0));
const budgetCap = computed(() => monthlyBudget.value[0] ?? 300);
const budgetPercent = computed(() =>
  Math.min(100, Math.round((totalSpend.value / budgetCap.value) * 100)),
);

function toggleProvider(item: ProviderRoute, enabled: boolean) {
  item.enabled = enabled;
  notice.value = `${enabled ? "Enabled" : "Paused"} routing through ${item.provider}.`;
}

function saveDefaults() {
  notice.value = `Saved default model (${defaultModel.value}) with $${budgetCap.value}/mo spend cap.`;
}
</script>

<template>
  <section aria-label="AI usage and models" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          AI Gateway
        </p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Models &amp; token usage</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Monitor token consumption, configure fallback routing, and enforce monthly spend caps.
        </p>
      </div>
      <StatusBadge variant="outline" :color="budgetPercent >= 80 ? 'orange' : 'green'">
        ${{ totalSpend }} / ${{ budgetCap }}
      </StatusBadge>
    </header>

    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <div class="grid gap-6 lg:grid-cols-2">
      <Frame>
        <FrameHeader>
          <FrameTitle class="flex items-center gap-2">
            <SparklesIcon aria-hidden="true" class="size-4 text-muted-foreground" />
            Routing defaults
          </FrameTitle>
          <FrameDescription
            >Choose the primary model and automatic provider fallback.</FrameDescription
          >
        </FrameHeader>
        <FramePanel class="space-y-4">
          <div class="space-y-2">
            <Label for="ai-default-model">Default model</Label>
            <Select v-model="defaultModel">
              <SelectTrigger id="ai-default-model" class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gemini-2.5-pro">Gemini 2.5 Pro</SelectItem>
                <SelectItem value="claude-sonnet-4">Claude Sonnet 4</SelectItem>
                <SelectItem value="gpt-4.1-mini">GPT-4.1 Mini</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="flex items-center justify-between gap-4 rounded-lg border p-3">
            <div class="space-y-0.5">
              <Label for="ai-fallback">Automatic fallback</Label>
              <p class="text-xs text-muted-foreground">
                Fail over to the next enabled provider if rate limits or 5xx responses occur.
              </p>
            </div>
            <Switch id="ai-fallback" v-model="fallbackEnabled" />
          </div>

          <Button type="button" @click="saveDefaults">Save routing settings</Button>
        </FramePanel>
      </Frame>

      <Frame>
        <FrameHeader>
          <FrameTitle class="flex items-center gap-2">
            <GaugeIcon aria-hidden="true" class="size-4 text-muted-foreground" />
            Monthly budget cap
          </FrameTitle>
          <FrameDescription
            >Hard stop or alert when aggregated model spend approaches your limit.</FrameDescription
          >
        </FrameHeader>
        <FramePanel class="space-y-4">
          <div class="space-y-2">
            <div class="flex items-center justify-between text-sm">
              <span class="text-muted-foreground">Current billing cycle</span>
              <span class="font-mono font-medium">${{ totalSpend }} ({{ budgetPercent }}%)</span>
            </div>
            <Progress :model-value="budgetPercent" />
          </div>

          <div class="space-y-2 pt-1">
            <div class="flex items-center justify-between text-sm">
              <Label>Monthly cap</Label>
              <span class="font-mono text-xs text-muted-foreground">${{ budgetCap }} / mo</span>
            </div>
            <Slider v-model="monthlyBudget" :min="100" :max="1000" :step="25" />
          </div>
        </FramePanel>
      </Frame>
    </div>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <CpuIcon aria-hidden="true" class="size-4 text-muted-foreground" />
          Connected model providers
        </FrameTitle>
        <FrameDescription>Toggle providers and inspect token volume per route.</FrameDescription>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul aria-label="AI providers list" class="divide-y divide-border">
          <li
            v-for="item in providers"
            :key="item.id"
            class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <p class="text-sm font-medium">{{ item.provider }}</p>
                <Badge variant="secondary" class="font-mono text-xs">{{ item.model }}</Badge>
              </div>
              <div
                class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground"
              >
                <span class="inline-flex items-center gap-1">
                  <KeyRoundIcon aria-hidden="true" class="size-3" />
                  <InlineCopyText :value="item.keyHint" size="xs">
                    {{ item.keyHint }}
                  </InlineCopyText>
                </span>
                <span>{{ item.tokensUsed }}</span>
                <span>${{ item.spend }} this month</span>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <StatusBadge variant="outline" :color="item.enabled ? 'green' : 'gray'">
                {{ item.enabled ? "Active" : "Paused" }}
              </StatusBadge>
              <Switch
                :model-value="item.enabled"
                :aria-label="`Toggle ${item.provider}`"
                @update:model-value="toggleProvider(item, $event)"
              />
            </div>
          </li>
        </ul>
      </FramePanel>
      <FrameFooter>
        {{ providers.filter((item) => item.enabled).length }} of {{ providers.length }} providers
        active
      </FrameFooter>
    </Frame>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { CreditCardIcon, GaugeIcon, ReceiptTextIcon } from "@lucide/vue";
import { Frame, FrameDescription, FrameHeader, FramePanel, FrameTitle } from "@/components/frame";
import { InlineTip } from "@/components/inline-tip";
import { LayerCard, LayerCardPrimary, LayerCardSecondary } from "@/components/layer-card";
import type { PricingPlanProps } from "@/components/pricing-plan";
import { PricingPlans } from "@/components/pricing-plans";
import { Slider } from "@/components/slider";
import { StatusBadge } from "@/components/status-badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type BillingCycle = "monthly" | "annual";
type PlanId = "hobby" | "pro" | "scale";

const cycle = shallowRef<BillingCycle>("monthly");
const currentPlanId = shallowRef<PlanId>("pro");
const spendAlert = ref<number[]>([200]);
const notice = shallowRef("");

const currentSpend = 148;

const planMeta: Record<
  PlanId,
  {
    name: string;
    description: string;
    monthly: number;
    annual: number;
    seats: string;
    features: string[];
  }
> = {
  hobby: {
    name: "Hobby",
    description: "For personal projects and prototypes.",
    monthly: 0,
    annual: 0,
    seats: "1 included seat",
    features: ["100k edge requests / mo", "10 GB bandwidth", "Community support"],
  },
  pro: {
    name: "Pro",
    description: "For growing teams shipping to production.",
    monthly: 49,
    annual: 39,
    seats: "5 included seats",
    features: ["2M edge requests / mo", "250 GB bandwidth", "Audit logs & preview links"],
  },
  scale: {
    name: "Scale",
    description: "Higher quotas, SSO, and priority support.",
    monthly: 149,
    annual: 119,
    seats: "15 included seats",
    features: ["10M edge requests / mo", "1 TB bandwidth", "SAML SSO & SLA guarantee"],
  },
};

const currentPlan = computed(() => planMeta[currentPlanId.value]);
const currentPrice = computed(() =>
  cycle.value === "monthly" ? currentPlan.value.monthly : currentPlan.value.annual,
);

const usageMetrics = [
  { label: "Edge requests", used: "1.34M", limit: "2M", percent: 67 },
  { label: "Bandwidth", used: "182 GB", limit: "250 GB", percent: 73 },
  { label: "Team seats", used: "4", limit: "5", percent: 80 },
];

const invoices = [
  { id: "INV-2026-11", date: "Nov 1, 2026", amount: "$148.00", status: "Paid" as const },
  { id: "INV-2026-10", date: "Oct 1, 2026", amount: "$132.00", status: "Paid" as const },
  { id: "INV-2026-09", date: "Sep 1, 2026", amount: "$96.00", status: "Paid" as const },
];

const spendLimit = computed(() => spendAlert.value[0] ?? 200);
const isNearThreshold = computed(() => currentSpend / spendLimit.value >= 0.8);

function selectPlan(id: PlanId) {
  if (id === currentPlanId.value) return;
  currentPlanId.value = id;
  notice.value = `Switched preview workspace to ${planMeta[id].name} (${cycle.value}). No charge was made.`;
}

const plans = computed<PricingPlanProps[]>(() =>
  (["hobby", "pro", "scale"] as const).map((id) => {
    const meta = planMeta[id];
    const isCurrent = currentPlanId.value === id;
    const price = cycle.value === "monthly" ? meta.monthly : meta.annual;
    return {
      title: meta.name,
      description: meta.description,
      badge: isCurrent ? "Current plan" : id === "pro" ? "Popular" : undefined,
      price: `$${price}`,
      billingCycle: "/mo",
      billingPeriod: cycle.value === "annual" && price > 0 ? "billed annually" : undefined,
      features: meta.features,
      highlight: isCurrent,
      variant: isCurrent ? "subtle" : "outline",
      button: {
        label: isCurrent ? "Current plan" : `Switch to ${meta.name}`,
        variant: isCurrent ? "secondary" : "default",
        disabled: isCurrent,
        onClick: () => selectPlan(id),
      },
    };
  }),
);
</script>

<template>
  <section aria-label="Billing and usage" class="w-full max-w-5xl min-w-0 space-y-6">
    <header class="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight">Billing &amp; usage</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Track monthly consumption, spend alerts, and your active subscription.
        </p>
      </div>
      <Tabs v-model="cycle" class="w-full sm:w-auto">
        <TabsList
          aria-label="Billing cycle"
          class="grid w-full grid-cols-2 sm:inline-flex sm:w-auto"
        >
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="annual">Annual (Save 20%)</TabsTrigger>
        </TabsList>
      </Tabs>
    </header>

    <LayerCard>
      <LayerCardPrimary class="gap-4 p-5">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div class="min-w-0 space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <CreditCardIcon aria-hidden="true" class="size-4 text-muted-foreground" />
              <h3 class="text-base font-semibold">{{ currentPlan.name }} plan</h3>
              <StatusBadge variant="outline" color="green">Active</StatusBadge>
            </div>
            <p class="text-sm text-muted-foreground">{{ currentPlan.description }}</p>
          </div>
          <div class="text-left sm:shrink-0 sm:text-right">
            <p class="text-2xl font-semibold tracking-tight tabular-nums">
              ${{ currentPrice }}<span class="text-sm font-normal text-muted-foreground">/mo</span>
            </p>
            <p class="text-xs text-muted-foreground">Next renewal on Jan 1, 2027</p>
          </div>
        </div>
      </LayerCardPrimary>
      <LayerCardSecondary
        class="flex-col items-start gap-1 text-xs font-normal sm:flex-row sm:items-center sm:justify-between"
      >
        <span>{{ currentPlan.seats }} · Visa ending in 4242</span>
        <span class="tabular-nums">Projected cycle spend: ${{ currentSpend }}</span>
      </LayerCardSecondary>
    </LayerCard>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <GaugeIcon aria-hidden="true" class="size-4" />
          Usage &amp; spend alert
        </FrameTitle>
        <FrameDescription>
          Monitor resource quotas and set a monthly email alert before overages occur.
        </FrameDescription>
      </FrameHeader>
      <FramePanel class="space-y-6">
        <div class="grid gap-4 md:grid-cols-3">
          <div
            v-for="item in usageMetrics"
            :key="item.label"
            class="min-w-0 space-y-2 rounded-lg border bg-card p-4"
          >
            <div class="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-sm">
              <span class="font-medium">{{ item.label }}</span>
              <span class="text-xs text-muted-foreground tabular-nums">
                {{ item.used }} / {{ item.limit }}
              </span>
            </div>
            <Progress :model-value="item.percent" :aria-label="item.label" class="h-1.5" />
          </div>
        </div>

        <Separator />

        <div class="space-y-4">
          <div class="px-2 sm:px-0">
            <Slider
              v-model="spendAlert"
              label="Monthly spend alert threshold"
              :min="100"
              :max="500"
              :step="25"
              :format="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"
            />
          </div>
          <InlineTip
            :variant="isNearThreshold ? 'warning' : 'info'"
            :label="isNearThreshold ? 'Threshold nearly reached' : 'Spend alert active'"
            class="w-full"
          >
            <span v-if="isNearThreshold">
              Projected spend (${{ currentSpend }}) is already above 80% of your ${{ spendLimit }}
              alert threshold.
            </span>
            <span v-else>
              We will notify workspace owners when monthly spend crosses ${{ spendLimit }}.
            </span>
          </InlineTip>
        </div>
      </FramePanel>
    </Frame>

    <div class="space-y-3">
      <div>
        <h3 class="text-base font-semibold tracking-tight">Available plans</h3>
        <p class="text-sm text-muted-foreground">
          Upgrade or downgrade at any time with prorated billing.
        </p>
      </div>
      <PricingPlans :plans="plans" compact />
    </div>

    <p v-if="notice" role="status" class="text-sm text-muted-foreground">{{ notice }}</p>

    <Frame>
      <FrameHeader>
        <FrameTitle class="flex items-center gap-2">
          <ReceiptTextIcon aria-hidden="true" class="size-4" />
          Recent invoices
        </FrameTitle>
        <FrameDescription>Download receipts for past billing periods.</FrameDescription>
      </FrameHeader>
      <FramePanel class="py-0">
        <ul aria-label="Invoices" class="divide-y divide-border">
          <li
            v-for="invoice in invoices"
            :key="invoice.id"
            class="flex flex-col gap-2 py-4 text-sm sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p class="font-medium">{{ invoice.id }}</p>
              <p class="text-xs text-muted-foreground">{{ invoice.date }}</p>
            </div>
            <div class="flex items-center justify-between gap-3 sm:justify-end">
              <span class="font-medium tabular-nums">{{ invoice.amount }}</span>
              <StatusBadge variant="outline" color="green">{{ invoice.status }}</StatusBadge>
            </div>
          </li>
        </ul>
      </FramePanel>
    </Frame>
  </section>
</template>

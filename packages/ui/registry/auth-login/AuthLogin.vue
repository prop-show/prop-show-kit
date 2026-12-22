<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { ArrowLeftIcon, KeyRoundIcon, MailIcon, ShieldCheckIcon } from "@lucide/vue";
import { InlineTip } from "@/components/inline-tip";
import { LayerCard, LayerCardPrimary, LayerCardSecondary } from "@/components/layer-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PinInput, PinInputGroup, PinInputSlot } from "@/components/ui/pin-input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type AuthMode = "signin" | "signup";

const mode = shallowRef<AuthMode>("signin");
const step = shallowRef<"credentials" | "verify" | "done">("credentials");
const name = shallowRef("");
const email = shallowRef("alex@example.com");
const password = shallowRef("");
const otp = ref<string[]>([]);
const notice = shallowRef("");

const canSubmitCredentials = computed(() => {
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  const hasPassword = password.value.length >= 6;
  if (mode.value === "signup") {
    return !!name.value.trim() && hasEmail && hasPassword;
  }
  return hasEmail && hasPassword;
});

const canVerify = computed(() => otp.value.filter(Boolean).length === 6);

function submitCredentials() {
  if (!canSubmitCredentials.value) return;
  step.value = "verify";
  otp.value = [];
  notice.value = `Sent a 6-digit verification code to ${email.value.trim()} (enter any 6 digits in this preview).`;
}

function submitVerify() {
  if (!canVerify.value) return;
  step.value = "done";
  notice.value =
    mode.value === "signup"
      ? `Created account for ${email.value.trim()} in this preview.`
      : `Signed in as ${email.value.trim()} in this preview.`;
}

function signInWithProvider(provider: string) {
  step.value = "done";
  notice.value = `Simulated ${provider} OAuth sign-in succeeded.`;
}

function resetFlow() {
  step.value = "credentials";
  password.value = "";
  otp.value = [];
  notice.value = "";
}
</script>

<template>
  <section aria-label="Authentication" class="mx-auto w-full max-w-md min-w-0 space-y-5">
    <InlineTip v-if="notice" variant="info" role="status">
      {{ notice }}
    </InlineTip>

    <LayerCard>
      <LayerCardPrimary class="space-y-5">
        <div class="space-y-1.5 text-center">
          <div
            class="mx-auto flex size-10 items-center justify-center rounded-xl border bg-muted/50"
          >
            <ShieldCheckIcon
              v-if="step === 'verify' || step === 'done'"
              aria-hidden="true"
              class="size-5 text-foreground"
            />
            <KeyRoundIcon v-else aria-hidden="true" class="size-5 text-foreground" />
          </div>
          <h2 class="text-xl font-semibold tracking-tight">
            <template v-if="step === 'verify'">Check your email</template>
            <template v-else-if="step === 'done'">You're signed in</template>
            <template v-else>{{
              mode === "signin" ? "Welcome back" : "Create your account"
            }}</template>
          </h2>
          <p class="text-sm text-muted-foreground">
            <template v-if="step === 'verify'">
              Enter the 6-digit verification code sent to {{ email }}.
            </template>
            <template v-else-if="step === 'done'"> Session verified for {{ email }}. </template>
            <template v-else>
              {{
                mode === "signin"
                  ? "Sign in to your PropShow workspace."
                  : "Start building with a free workspace."
              }}
            </template>
          </p>
        </div>

        <template v-if="step === 'credentials'">
          <Tabs v-model="mode" class="w-full">
            <TabsList class="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Sign up</TabsTrigger>
            </TabsList>
          </Tabs>

          <div class="grid grid-cols-2 gap-2">
            <Button type="button" variant="outline" @click="signInWithProvider('GitHub')">
              GitHub
            </Button>
            <Button type="button" variant="outline" @click="signInWithProvider('Google')">
              Google
            </Button>
          </div>

          <div class="relative flex items-center">
            <Separator class="flex-1" />
            <span class="px-2 text-xs uppercase text-muted-foreground">Or continue with email</span>
            <Separator class="flex-1" />
          </div>

          <form class="space-y-4" @submit.prevent="submitCredentials">
            <div v-if="mode === 'signup'" class="space-y-2">
              <Label for="auth-name">Full name</Label>
              <Input id="auth-name" v-model="name" placeholder="Alex Rivera" />
            </div>

            <div class="space-y-2">
              <Label for="auth-email">Work email</Label>
              <Input id="auth-email" v-model="email" type="email" placeholder="alex@example.com" />
            </div>

            <div class="space-y-2">
              <Label for="auth-password">Password</Label>
              <Input
                id="auth-password"
                v-model="password"
                type="password"
                placeholder="At least 6 characters"
              />
            </div>

            <Button type="submit" class="w-full" :disabled="!canSubmitCredentials">
              <MailIcon aria-hidden="true" class="size-4" />
              {{ mode === "signin" ? "Continue" : "Create account" }}
            </Button>
          </form>
        </template>

        <template v-else-if="step === 'verify'">
          <form class="space-y-5" @submit.prevent="submitVerify">
            <div class="flex justify-center">
              <PinInput v-model="otp" placeholder="○">
                <PinInputGroup>
                  <PinInputSlot v-for="index in 6" :key="index" :index="index - 1" />
                </PinInputGroup>
              </PinInput>
            </div>

            <div class="space-y-2">
              <Button type="submit" class="w-full" :disabled="!canVerify">Verify code</Button>
              <Button type="button" variant="ghost" class="w-full" @click="step = 'credentials'">
                <ArrowLeftIcon aria-hidden="true" class="size-4" />
                Back to sign in
              </Button>
            </div>
          </form>
        </template>

        <template v-else>
          <Button type="button" variant="outline" class="w-full" @click="resetFlow">
            Restart preview flow
          </Button>
        </template>
      </LayerCardPrimary>

      <LayerCardSecondary class="text-center text-xs text-muted-foreground">
        Preview mode: credentials and verification codes stay in memory.
      </LayerCardSecondary>
    </LayerCard>
  </section>
</template>

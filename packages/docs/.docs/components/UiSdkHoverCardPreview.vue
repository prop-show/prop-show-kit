<script setup lang="ts">
import { CalendarDaysIcon } from "@lucide/vue";
import { Avatar, AvatarFallback } from "../../../ui/registry/ui-sdk/ui-sdk-avatar";
import { buttonVariants } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-hover-card";
</script>

<template>
  <PreviewFrame>
    <HoverCard :delay="200">
      <HoverCardTrigger
        href="https://vuejs.org"
        target="_blank"
        rel="noreferrer"
        :class="buttonVariants({ variant: 'link' })"
      >
        @vuejs
      </HoverCardTrigger>
      <HoverCardContent class="w-80">
        <div class="flex justify-between gap-4">
          <Avatar>
            <AvatarFallback>VU</AvatarFallback>
          </Avatar>
          <div class="space-y-1">
            <h4 class="text-sm font-semibold">@vuejs</h4>
            <p class="text-sm">Progressive JavaScript framework for building web interfaces.</p>
            <div class="flex items-center pt-1 text-xs text-muted-foreground">
              <CalendarDaysIcon class="mr-1.5 size-3.5 opacity-70" aria-hidden="true" />
              <span>Joined February 2014</span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  </PreviewFrame>
</template>

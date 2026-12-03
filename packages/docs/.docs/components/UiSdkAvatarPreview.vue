<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from "../../../ui/registry/ui-sdk/ui-sdk-avatar";

const sampleAvatar =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%233462ad'/%3E%3Cstop offset='100%25' stop-color='%237ea6ea'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' fill='url(%23g)'/%3E%3Ccircle cx='32' cy='25' r='11' fill='%23ffffff' fill-opacity='0.92'/%3E%3Cpath d='M14 56c2-11 10-16 18-16s16 5 18 16' fill='%23ffffff' fill-opacity='0.92'/%3E%3C/svg%3E";
</script>

<template>
  <PreviewFrame>
    <div class="flex flex-wrap items-center gap-6">
      <Avatar class="size-10">
        <AvatarImage :src="sampleAvatar" alt="Alex Chen" />
        <AvatarFallback class="text-xs font-medium">AC</AvatarFallback>
      </Avatar>

      <Avatar class="size-10 rounded-lg">
        <AvatarFallback class="rounded-lg text-xs font-medium">PK</AvatarFallback>
      </Avatar>

      <div class="flex -space-x-2">
        <Avatar class="ring-2 ring-background">
          <AvatarImage :src="sampleAvatar" alt="Alex Chen" />
          <AvatarFallback class="text-xs font-medium">AC</AvatarFallback>
        </Avatar>
        <Avatar class="ring-2 ring-background">
          <AvatarFallback class="text-xs font-medium">JL</AvatarFallback>
        </Avatar>
        <Avatar class="ring-2 ring-background">
          <AvatarFallback class="text-xs font-medium">MR</AvatarFallback>
        </Avatar>
      </div>
    </div>
  </PreviewFrame>
</template>

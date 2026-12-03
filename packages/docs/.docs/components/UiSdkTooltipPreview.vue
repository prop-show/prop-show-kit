<script setup lang="ts">
import { BoldIcon, ItalicIcon, PlusIcon, UnderlineIcon } from "@lucide/vue";
import { buttonVariants } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipShortcut,
  TooltipTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-tooltip";
</script>

<template>
  <PreviewFrame>
    <TooltipProvider :delay="200">
      <div class="flex flex-wrap items-center justify-center gap-3">
        <Tooltip>
          <TooltipTrigger :class="buttonVariants({ variant: 'outline' })">Hover</TooltipTrigger>
          <TooltipContent>
            <p>Add to library</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip shortcut="mod+s">
          <TooltipTrigger :class="buttonVariants({ variant: 'outline' })">Save</TooltipTrigger>
          <TooltipContent class="flex items-center gap-2">
            <span>Save changes</span>
            <TooltipShortcut class="font-mono text-[11px] opacity-75" />
          </TooltipContent>
        </Tooltip>

        <div class="flex items-center gap-1 rounded-md border p-1">
          <Tooltip shortcut="mod+b">
            <TooltipTrigger :class="buttonVariants({ variant: 'ghost', size: 'icon-sm' })">
              <BoldIcon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent side="bottom" class="flex items-center gap-1.5">
              <span>Bold</span>
              <TooltipShortcut class="font-mono text-[11px] opacity-75" />
            </TooltipContent>
          </Tooltip>

          <Tooltip shortcut="mod+i">
            <TooltipTrigger :class="buttonVariants({ variant: 'ghost', size: 'icon-sm' })">
              <ItalicIcon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent side="bottom" class="flex items-center gap-1.5">
              <span>Italic</span>
              <TooltipShortcut class="font-mono text-[11px] opacity-75" />
            </TooltipContent>
          </Tooltip>

          <Tooltip shortcut="mod+u">
            <TooltipTrigger :class="buttonVariants({ variant: 'ghost', size: 'icon-sm' })">
              <UnderlineIcon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent side="bottom" class="flex items-center gap-1.5">
              <span>Underline</span>
              <TooltipShortcut class="font-mono text-[11px] opacity-75" />
            </TooltipContent>
          </Tooltip>
        </div>

        <Tooltip>
          <TooltipTrigger :class="buttonVariants({ variant: 'outline', size: 'icon' })">
            <PlusIcon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent side="right">New workspace</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  </PreviewFrame>
</template>

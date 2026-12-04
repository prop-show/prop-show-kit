<script setup lang="ts">
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "@lucide/vue";
import { ToastRegion as ToastRegionPrimitive, type Toaster } from "@ui-sdk/vue/toast";
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";
import Toast from "./Toast.vue";
import ToastAction from "./ToastAction.vue";
import ToastClose from "./ToastClose.vue";
import ToastDescription from "./ToastDescription.vue";
import ToastTitle from "./ToastTitle.vue";

const props = withDefaults(
  defineProps<{
    toaster?: Toaster<any>;
    side?: "top" | "bottom";
    align?: "start" | "center" | "end";
    maxVisible?: number;
    expanded?: boolean;
    shortcut?: string | null;
    pendingAnnouncement?: string;
    debug?: boolean;
    container?: Element | DocumentFragment | null;
    class?: HTMLAttributes["class"];
  }>(),
  {
    side: "bottom",
    align: "end",
    expanded: undefined,
    shortcut: undefined,
    debug: undefined,
  },
);
</script>

<template>
  <ToastRegionPrimitive
    data-slot="toast-region"
    :toaster="props.toaster"
    :side="props.side"
    :align="props.align"
    :max-visible="props.maxVisible"
    :expanded="props.expanded"
    :shortcut="props.shortcut"
    :pending-announcement="props.pendingAnnouncement"
    :debug="props.debug"
    :container="props.container"
    :class="
      cn(
        'fixed z-60 w-[22rem] max-w-[calc(100vw-2rem)] p-0 outline-none [--toast-gap:12px] [--toast-peek:14px]',
        'data-[side=bottom]:bottom-4 data-[side=top]:top-4',
        'data-[align=center]:left-1/2 data-[align=center]:-translate-x-1/2 data-[align=end]:end-4 data-[align=start]:start-4',
        '[&_ol]:relative [&_ol]:m-0 [&_ol]:block [&_ol]:h-[calc(var(--toast-front-height,0px)+max(var(--toast-count,1)-1,0)*var(--toast-peek))] [&_ol]:list-none [&_ol]:p-0 motion-safe:[&_ol]:transition-[height] motion-safe:[&_ol]:duration-300 motion-safe:[&_ol]:ease-out',
        'data-expanded:[&_ol]:h-[calc(var(--toast-stack-height,0px)+max(var(--toast-count,1)-1,0)*var(--toast-gap))]',
        props.class,
      )
    "
  >
    <template #default="{ toast: currentToast, item }">
      <slot :toast="currentToast" :item="item">
        <Toast>
          <CircleCheckIcon
            v-if="currentToast.type === 'success'"
            aria-hidden="true"
            class="size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
          />
          <OctagonXIcon
            v-else-if="currentToast.type === 'error'"
            aria-hidden="true"
            class="size-4 shrink-0 text-destructive"
          />
          <TriangleAlertIcon
            v-else-if="currentToast.type === 'warning'"
            aria-hidden="true"
            class="size-4 shrink-0 text-amber-600 dark:text-amber-400"
          />
          <InfoIcon
            v-else-if="currentToast.type === 'info'"
            aria-hidden="true"
            class="size-4 shrink-0 text-blue-600 dark:text-blue-400"
          />
          <Loader2Icon
            v-else-if="currentToast.type === 'loading'"
            aria-hidden="true"
            class="size-4 shrink-0 animate-spin text-muted-foreground"
          />

          <div class="grid min-w-0 flex-1 gap-1">
            <ToastTitle />
            <ToastDescription />
          </div>

          <div class="flex shrink-0 items-center gap-1.5">
            <ToastAction />
            <ToastClose v-if="currentToast.cancel" :action="currentToast.cancel.onCancel">
              {{ currentToast.cancel.label }}
            </ToastClose>
            <ToastClose v-else-if="currentToast.dismissible !== false" />
          </div>
        </Toast>
      </slot>
    </template>
  </ToastRegionPrimitive>
</template>

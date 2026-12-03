import type { ComputedRef, InjectionKey } from "vue";

export { createTooltipController, TooltipArrow, TooltipShortcut } from "@ui-sdk/vue/tooltip";
export { default as Tooltip } from "./Tooltip.vue";
export { default as TooltipContent } from "./TooltipContent.vue";
export { default as TooltipProvider } from "./TooltipProvider.vue";
export { default as TooltipTrigger } from "./TooltipTrigger.vue";

export interface TooltipProviderContext {
  delay: ComputedRef<number | undefined>;
  closeDelay: ComputedRef<number | undefined>;
  disabled: ComputedRef<boolean | undefined>;
}

export const tooltipProviderContextKey: InjectionKey<TooltipProviderContext> =
  Symbol("ui-sdk-tooltip-provider");

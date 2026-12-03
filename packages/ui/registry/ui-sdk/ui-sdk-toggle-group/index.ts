import type { InjectionKey, Ref } from "vue";
import type { ToggleVariants } from "../ui-sdk-toggle";

export interface ToggleGroupContext {
  variant: Ref<ToggleVariants["variant"]>;
  size: Ref<ToggleVariants["size"]>;
  spacing: Ref<number>;
}

export const toggleGroupContextKey: InjectionKey<ToggleGroupContext> = Symbol("toggleGroupContext");

export { default as ToggleGroup } from "./ToggleGroup.vue";
export { default as ToggleGroupItem } from "./ToggleGroupItem.vue";

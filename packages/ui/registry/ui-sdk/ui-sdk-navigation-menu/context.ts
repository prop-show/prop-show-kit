import type { ComputedRef, InjectionKey } from "vue";

export const NAVIGATION_MENU_VIEWPORT_KEY: InjectionKey<ComputedRef<boolean>> = Symbol(
  "navigation-menu-viewport",
);

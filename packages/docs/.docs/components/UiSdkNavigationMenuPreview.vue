<script setup lang="ts">
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../../../ui/registry/ui-sdk/ui-sdk-navigation-menu";

const components = [
  {
    title: "Alert Dialog",
    href: "/ui-sdk/alert-dialog",
    description: "A modal dialog that interrupts the user with important content.",
  },
  {
    title: "Hover Card",
    href: "/ui-sdk/hover-card",
    description: "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/ui-sdk/progress",
    description: "Displays an indicator showing the completion progress of a task.",
  },
  {
    title: "Scroll Area",
    href: "/ui-sdk/scroll-area",
    description: "Visually or semantically separates content with custom scrollbars.",
  },
  {
    title: "Tabs",
    href: "/ui-sdk/tabs",
    description: "A set of layered sections of content displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/ui-sdk/tooltip",
    description: "A popup that displays information related to an element on hover.",
  },
];
</script>

<template>
  <PreviewFrame>
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem value="getting-started">
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul
              class="m-0 grid list-none gap-2 p-0 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]"
            >
              <li class="row-span-3">
                <NavigationMenuLink
                  href="/ui-sdk"
                  class="flex h-full w-full flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none select-none focus:shadow-md"
                >
                  <div class="mt-4 mb-2 text-lg font-medium">UI SDK</div>
                  <p class="text-sm leading-tight text-muted-foreground">
                    Accessible headless primitives styled with Tailwind CSS v4.
                  </p>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/ui-sdk">
                  <div class="text-sm leading-none font-medium">Introduction</div>
                  <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    Reusable Vue components built with @ui-sdk/vue and Tailwind CSS.
                  </p>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/ui-sdk/button">
                  <div class="text-sm leading-none font-medium">Installation</div>
                  <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    Add components straight into your repository with the shadcn-vue CLI.
                  </p>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="/ui-sdk/dropdown-menu">
                  <div class="text-sm leading-none font-medium">Menus</div>
                  <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    Dropdown, context, menubar, and navigation menus with roving focus.
                  </p>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul
              class="m-0 grid w-[400px] list-none gap-2 p-0 md:w-[500px] md:grid-cols-2 lg:w-[600px]"
            >
              <li v-for="item in components" :key="item.title">
                <NavigationMenuLink :href="item.href">
                  <div class="text-sm leading-none font-medium">{{ item.title }}</div>
                  <p class="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    {{ item.description }}
                  </p>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="docs">
          <NavigationMenuLink href="/ui-sdk" :class="navigationMenuTriggerStyle()">
            Documentation
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </PreviewFrame>
</template>

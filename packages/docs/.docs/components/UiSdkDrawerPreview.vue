<script setup lang="ts">
import { MinusIcon, PlusIcon } from "@lucide/vue";
import { shallowRef } from "vue";
import { Button, buttonVariants } from "../../../ui/registry/ui-sdk/ui-sdk-button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-drawer";

const goal = shallowRef(350);

function adjustGoal(delta: number) {
  goal.value = Math.max(200, Math.min(400, goal.value + delta));
}
</script>

<template>
  <PreviewFrame>
    <Drawer>
      <DrawerTrigger :class="buttonVariants({ variant: 'outline' })">Open Drawer</DrawerTrigger>
      <DrawerContent>
        <div class="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Move Goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
          </DrawerHeader>
          <div class="p-4 pb-0">
            <div class="flex items-center justify-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                class="size-8 shrink-0 rounded-full"
                :disabled="goal <= 200"
                aria-label="Decrease goal"
                @click="adjustGoal(-10)"
              >
                <MinusIcon aria-hidden="true" />
              </Button>
              <div class="flex-1 text-center">
                <div class="text-6xl font-bold tracking-tighter">{{ goal }}</div>
                <div class="text-xs text-muted-foreground uppercase">Calories/day</div>
              </div>
              <Button
                variant="outline"
                size="icon"
                class="size-8 shrink-0 rounded-full"
                :disabled="goal >= 400"
                aria-label="Increase goal"
                @click="adjustGoal(10)"
              >
                <PlusIcon aria-hidden="true" />
              </Button>
            </div>
          </div>
          <DrawerFooter>
            <DrawerClose :class="buttonVariants()">Submit</DrawerClose>
            <DrawerClose :class="buttonVariants({ variant: 'outline' })">Cancel</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  </PreviewFrame>
</template>

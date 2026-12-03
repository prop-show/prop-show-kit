<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../ui/registry/ui-sdk/ui-sdk-accordion";
</script>

<template>
  <PreviewFrame>
    <Accordion :default-value="['item-1']" collapsible class="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA disclosure pattern with full keyboard navigation.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>
          Yes. It ships with Tailwind v4 New York styles and smooth height transitions via
          <code class="text-xs">--accordion-panel-height</code>.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Can multiple items open at once?</AccordionTrigger>
        <AccordionContent>
          Yes. Pass the <code class="text-xs">multiple</code> prop to allow expanding more than one
          section simultaneously.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  </PreviewFrame>
</template>

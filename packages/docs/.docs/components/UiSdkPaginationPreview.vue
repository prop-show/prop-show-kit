<script setup lang="ts">
import { shallowRef } from "vue";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../../ui/registry/ui-sdk/ui-sdk-pagination";

const page = shallowRef(5);
</script>

<template>
  <PreviewFrame>
    <div class="w-full space-y-3">
      <Pagination v-model="page" :page-count="10">
        <PaginationContent v-slot="{ state }">
          <PaginationItem>
            <PaginationPrevious />
          </PaginationItem>
          <PaginationItem v-for="item in state.items" :key="item">
            <PaginationLink v-if="typeof item === 'number'" :page="item" />
            <PaginationEllipsis v-else />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <p class="text-muted-foreground text-center text-xs tabular-nums">Page {{ page }} of 10</p>
    </div>
  </PreviewFrame>
</template>

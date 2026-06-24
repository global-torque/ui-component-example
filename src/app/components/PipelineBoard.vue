<script setup lang="ts">
import { UsersRound } from '@lucide/vue';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { Separator } from '@/components/ui/separator';

import type { PipelineColumnModel } from '../models';
import { toneBadgeVariant } from './tone';

defineProps<{
  columns: PipelineColumnModel[];
}>();
</script>

<template>
  <div class="grid gap-4 xl:grid-cols-4" aria-label="Investor pipeline">
    <Card v-for="column in columns" :key="column.id" class="min-h-80">
      <CardHeader>
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <CardTitle>
              <h2>{{ column.statusLabel }}</h2>
            </CardTitle>
            <p class="mt-1 text-sm text-muted-foreground">{{ column.summaryLabel }}</p>
          </div>
          <Badge :variant="toneBadgeVariant(column.tone)">{{ column.rows.length }}</Badge>
        </div>
      </CardHeader>

      <CardContent>
        <Empty v-if="column.rows.length === 0" class="min-h-52 border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <UsersRound />
            </EmptyMedia>
            <EmptyTitle>No matching investors</EmptyTitle>
            <EmptyDescription>This stage has no rows for the current filters.</EmptyDescription>
          </EmptyHeader>
        </Empty>

        <div v-else class="flex flex-col gap-3">
          <Card v-for="row in column.rows" :key="row.id" size="sm">
            <CardHeader>
              <CardTitle>{{ row.investorLabel }}</CardTitle>
              <p class="text-sm text-muted-foreground">{{ row.fundLabel }}</p>
            </CardHeader>
            <CardContent>
              <dl class="grid grid-cols-2 gap-3">
                <div>
                  <dt class="text-xs font-medium text-muted-foreground">Capital</dt>
                  <dd class="mt-1 font-medium">{{ row.totalInvested }}</dd>
                </div>
                <div>
                  <dt class="text-xs font-medium text-muted-foreground">Risk</dt>
                  <dd class="mt-1 font-medium">{{ row.riskLabel }}</dd>
                </div>
              </dl>
              <Separator class="my-3" />
              <p class="text-sm text-muted-foreground">{{ row.nextStepLabel }}</p>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

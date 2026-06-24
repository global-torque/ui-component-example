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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useMediaQuery } from '@vueuse/core';

import type { InvestorRowModel } from '../models';
import { toneBadgeVariant } from './tone';

defineProps<{
  rows: InvestorRowModel[];
}>();

const isDesktop = useMediaQuery('(min-width: 768px)');
</script>

<template>
  <Card aria-labelledby="investors-table-heading">
    <CardHeader>
      <CardTitle id="investors-table-heading">Investor list</CardTitle>
    </CardHeader>

    <CardContent>
      <Empty v-if="rows.length === 0">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <UsersRound />
          </EmptyMedia>
          <EmptyTitle>No matching investors</EmptyTitle>
          <EmptyDescription>No investors match the current filters.</EmptyDescription>
        </EmptyHeader>
      </Empty>

      <div v-else-if="!isDesktop" class="flex flex-col gap-4">
        <div v-for="(row, index) in rows" :key="row.id" class="flex flex-col gap-3">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="font-medium">{{ row.investorLabel }}</p>
              <p class="text-sm text-muted-foreground">{{ row.entityType }}</p>
            </div>
            <Badge :variant="toneBadgeVariant(row.tone)">{{ row.statusLabel }}</Badge>
          </div>
          <dl class="grid grid-cols-2 gap-3">
            <div>
              <dt class="text-xs font-medium text-muted-foreground">Fund</dt>
              <dd class="mt-1 font-medium">{{ row.fundLabel }}</dd>
            </div>
            <div>
              <dt class="text-xs font-medium text-muted-foreground">Total invested</dt>
              <dd class="mt-1 font-medium">{{ row.totalInvested }}</dd>
            </div>
            <div>
              <dt class="text-xs font-medium text-muted-foreground">Last activity</dt>
              <dd class="mt-1 font-medium">{{ row.lastActivityLabel }}</dd>
            </div>
            <div>
              <dt class="text-xs font-medium text-muted-foreground">Next step</dt>
              <dd class="mt-1 font-medium">{{ row.nextStepLabel }}</dd>
            </div>
          </dl>
          <Separator v-if="index < rows.length - 1" />
        </div>
      </div>

      <Table v-else>
        <TableHeader>
          <TableRow>
            <TableHead>Investor</TableHead>
            <TableHead>Fund</TableHead>
            <TableHead>Total invested</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last activity</TableHead>
            <TableHead>Next step</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="row in rows" :key="row.id">
            <TableCell>
              <div class="flex flex-col gap-1">
                <span class="font-medium">{{ row.investorLabel }}</span>
                <span class="text-sm text-muted-foreground">{{ row.entityType }}</span>
              </div>
            </TableCell>
            <TableCell>{{ row.fundLabel }}</TableCell>
            <TableCell>{{ row.totalInvested }}</TableCell>
            <TableCell>
              <Badge :variant="toneBadgeVariant(row.tone)">{{ row.statusLabel }}</Badge>
            </TableCell>
            <TableCell>{{ row.lastActivityLabel }}</TableCell>
            <TableCell>{{ row.nextStepLabel }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </CardContent>
  </Card>
</template>

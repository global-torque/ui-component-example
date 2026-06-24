<script setup lang="ts">
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

import type { TransactionRowModel } from '../models';
import { toneBadgeVariant } from './tone';

defineProps<{
  rows: TransactionRowModel[];
}>();

const isDesktop = useMediaQuery('(min-width: 768px)');
</script>

<template>
  <Card aria-labelledby="transactions-heading">
    <CardHeader>
      <CardTitle id="transactions-heading">Recent transactions</CardTitle>
    </CardHeader>

    <CardContent>
      <div v-if="!isDesktop" class="flex flex-col gap-4">
        <div v-for="(row, index) in rows" :key="row.id" class="flex flex-col gap-3">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="font-medium">{{ row.investorLabel }}</p>
              <p class="text-sm text-muted-foreground">{{ row.fundLabel }}</p>
            </div>
            <Badge :variant="toneBadgeVariant(row.tone)">{{ row.statusLabel }}</Badge>
          </div>
          <dl class="grid grid-cols-2 gap-3">
            <div>
              <dt class="text-xs font-medium text-muted-foreground">Amount</dt>
              <dd class="mt-1 font-medium">{{ row.amount }}</dd>
            </div>
            <div>
              <dt class="text-xs font-medium text-muted-foreground">Date</dt>
              <dd class="mt-1 font-medium">{{ row.date }}</dd>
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
            <TableHead>Amount</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="row in rows" :key="row.id">
            <TableCell class="font-medium">{{ row.investorLabel }}</TableCell>
            <TableCell>{{ row.fundLabel }}</TableCell>
            <TableCell>{{ row.amount }}</TableCell>
            <TableCell>{{ row.date }}</TableCell>
            <TableCell>
              <Badge :variant="toneBadgeVariant(row.tone)">{{ row.statusLabel }}</Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </CardContent>
  </Card>
</template>

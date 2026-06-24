<script setup lang="ts">
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import type { FundCardModel } from '../models';
import { toneBadgeVariant } from './tone';

defineProps<{
  funds: FundCardModel[];
}>();
</script>

<template>
  <div class="grid gap-4 xl:grid-cols-3">
    <Card v-for="fund in funds" :key="fund.id">
      <CardHeader>
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <CardTitle>
              <h2>{{ fund.name }}</h2>
            </CardTitle>
            <p class="mt-1 text-sm text-muted-foreground">{{ fund.strategy }}</p>
          </div>
          <Badge :variant="toneBadgeVariant(fund.tone)">{{ fund.status }}</Badge>
        </div>
      </CardHeader>

      <CardContent>
        <dl class="grid gap-4 sm:grid-cols-3">
          <div class="min-w-0">
            <dt class="text-xs font-medium text-muted-foreground">AUM</dt>
            <dd class="mt-1 font-medium">{{ fund.aum }}</dd>
          </div>
          <div class="min-w-0">
            <dt class="text-xs font-medium text-muted-foreground">NAV</dt>
            <dd class="mt-1 font-medium">{{ fund.nav }}</dd>
          </div>
          <div class="min-w-0">
            <dt class="text-xs font-medium text-muted-foreground">Capacity</dt>
            <dd class="mt-1 font-medium">{{ fund.capacity }}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  </div>
</template>

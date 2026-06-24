<script setup lang="ts">
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

import type { ActivityItemModel } from '../models';
import { toneBadgeVariant } from './tone';

defineProps<{
  items: ActivityItemModel[];
}>();
</script>

<template>
  <Card aria-labelledby="activity-heading">
    <CardHeader>
      <CardTitle id="activity-heading">Activity</CardTitle>
    </CardHeader>

    <CardContent>
      <ol class="flex flex-col gap-4">
        <li v-for="(item, index) in items" :key="item.id" class="flex flex-col gap-4">
          <div class="flex items-start justify-between gap-4">
            <div class="min-w-0">
              <p class="font-medium">{{ item.label }}</p>
              <p class="mt-1 text-sm text-muted-foreground">{{ item.detail }}</p>
            </div>
            <Badge :variant="toneBadgeVariant(item.tone)">{{ item.timeLabel }}</Badge>
          </div>
          <Separator v-if="index < items.length - 1" />
        </li>
      </ol>
    </CardContent>
  </Card>
</template>

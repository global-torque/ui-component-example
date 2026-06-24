<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import type { DashboardMetric } from '../models';

defineProps<{
  metrics: DashboardMetric[];
}>();
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
    <Card v-for="metric in metrics" :key="metric.label">
      <CardHeader>
        <CardDescription>{{ metric.label }}</CardDescription>
        <CardTitle class="text-2xl">{{ metric.value }}</CardTitle>
      </CardHeader>
      <CardContent>
        <p class="text-sm text-muted-foreground">{{ metric.note }}</p>
      </CardContent>
    </Card>
  </div>
</template>

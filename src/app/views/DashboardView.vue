<script setup lang="ts">
import { RefreshCw } from '@lucide/vue';
import { onMounted, reactive } from 'vue';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

import ActivityFeed from '../components/ActivityFeed.vue';
import FundCardGrid from '../components/FundCardGrid.vue';
import MetricStrip from '../components/MetricStrip.vue';
import TransactionTable from '../components/TransactionTable.vue';
import { useDashboardViewModel } from '../view-models/useDashboardViewModel';

const vm = reactive(useDashboardViewModel());

onMounted(() => {
  void vm.refresh();
});
</script>

<template>
  <section class="flex flex-col gap-5 p-4 md:p-6" aria-labelledby="dashboard-heading">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-sm font-medium text-muted-foreground">Dashboard</p>
        <h1 id="dashboard-heading" class="mt-1 text-2xl font-semibold tracking-tight">
          Fund manager overview
        </h1>
      </div>
      <Button variant="outline" type="button" :disabled="vm.loading" @click="vm.refresh">
        <RefreshCw data-icon="inline-start" aria-hidden="true" />
        <span>{{ vm.loading ? 'Loading' : 'Refresh' }}</span>
      </Button>
    </div>

    <Alert v-if="vm.error" variant="destructive">
      <AlertTitle>Dashboard unavailable</AlertTitle>
      <AlertDescription>{{ vm.error }}</AlertDescription>
    </Alert>

    <div v-if="vm.loading && !vm.hasDashboardData" class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <Skeleton v-for="index in 4" :key="index" class="h-32" />
    </div>

    <template v-if="vm.hasDashboardData">
      <MetricStrip :metrics="vm.metrics" />
      <FundCardGrid :funds="vm.fundCards" />

      <div class="grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.55fr)]">
        <TransactionTable :rows="vm.transactions" />
        <ActivityFeed :items="vm.activity" />
      </div>
    </template>
  </section>
</template>

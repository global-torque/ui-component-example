<script setup lang="ts">
import { Kanban, RefreshCw, Search, Table2 } from '@lucide/vue';
import { onMounted, reactive } from 'vue';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

import InvestorTable from '../components/InvestorTable.vue';
import MetricStrip from '../components/MetricStrip.vue';
import PipelineBoard from '../components/PipelineBoard.vue';
import { useInvestorsViewModel } from '../view-models/useInvestorsViewModel';

const vm = reactive(useInvestorsViewModel());

function updateMode(value: unknown) {
  if (value === 'table' || value === 'pipeline') {
    vm.setMode(value);
  }
}

onMounted(() => {
  void vm.refresh();
});
</script>

<template>
  <section class="flex flex-col gap-5 p-4 md:p-6" aria-labelledby="investors-heading">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="text-sm font-medium text-muted-foreground">Investors</p>
        <h1 id="investors-heading" class="mt-1 text-2xl font-semibold tracking-tight">
          Investor pipeline
        </h1>
      </div>
      <Button variant="outline" type="button" :disabled="vm.loading" @click="vm.refresh">
        <RefreshCw data-icon="inline-start" aria-hidden="true" />
        <span>{{ vm.loading ? 'Loading' : 'Refresh' }}</span>
      </Button>
    </div>

    <Alert v-if="vm.error" variant="destructive">
      <AlertTitle>Investors unavailable</AlertTitle>
      <AlertDescription>{{ vm.error }}</AlertDescription>
    </Alert>

    <div v-if="vm.loading && vm.rows.length === 0" class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <Skeleton v-for="index in 4" :key="index" class="h-32" />
    </div>

    <template v-if="vm.rows.length > 0">
      <MetricStrip :metrics="vm.metrics" />

      <Card>
        <CardContent>
          <FieldGroup class="grid gap-4 lg:grid-cols-[minmax(220px,1.2fr)_minmax(180px,0.6fr)_minmax(220px,0.8fr)_auto_auto] lg:items-end">
            <Field>
              <FieldLabel for="investor-search">Search</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Search aria-hidden="true" />
                </InputGroupAddon>
                <InputGroupInput
                  id="investor-search"
                  v-model="vm.search"
                  type="search"
                  aria-label="Search investors"
                  placeholder="Search investors"
                />
              </InputGroup>
            </Field>

            <Field>
              <FieldLabel>Status</FieldLabel>
              <Select v-model="vm.statusFilter">
                <SelectTrigger class="w-full" aria-label="Status filter">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem v-for="status in vm.filterOptions.status" :key="status" :value="status">
                      {{ status }}
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel>Fund</FieldLabel>
              <Select v-model="vm.fundFilter">
                <SelectTrigger class="w-full" aria-label="Fund filter">
                  <SelectValue placeholder="Fund" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem v-for="fund in vm.filterOptions.funds" :key="fund" :value="fund">
                      {{ fund }}
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel class="sr-only">Investor view mode</FieldLabel>
              <ToggleGroup
                :model-value="vm.mode"
                type="single"
                variant="outline"
                @update:model-value="updateMode"
              >
                <ToggleGroupItem value="table" aria-label="Table">
                  <Table2 data-icon="inline-start" aria-hidden="true" />
                  <span>Table</span>
                </ToggleGroupItem>
                <ToggleGroupItem value="pipeline" aria-label="Pipeline">
                  <Kanban data-icon="inline-start" aria-hidden="true" />
                  <span>Pipeline</span>
                </ToggleGroupItem>
              </ToggleGroup>
            </Field>

            <Button
              variant="ghost"
              type="button"
              :disabled="vm.activeFilterCount === 0"
              @click="vm.resetFilters"
            >
              Reset
            </Button>
          </FieldGroup>
        </CardContent>
      </Card>

      <div class="flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <strong>{{ vm.resultCountLabel }}</strong>
        <span>{{ vm.activeFilterCount }} active filters</span>
      </div>

      <InvestorTable v-if="vm.mode === 'table'" :rows="vm.filteredRows" />
      <PipelineBoard v-else :columns="vm.pipelineColumns" />
    </template>
  </section>
</template>

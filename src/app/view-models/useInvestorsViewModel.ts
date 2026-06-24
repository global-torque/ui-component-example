import { computed, ref } from 'vue';

import { getInvestorsMock } from '../mock/mockAdminService';
import type {
  DashboardMetric,
  InvestorFilterOptionsModel,
  InvestorRowModel,
  PipelineColumnModel,
  PipelineGroupModel,
} from '../models';

type InvestorViewMode = 'table' | 'pipeline';

const ALL_STATUSES = 'All statuses';
const ALL_FUNDS = 'All funds';

function matchesSearch(row: InvestorRowModel, query: string) {
  if (!query) {
    return true;
  }

  const haystack = [
    row.investorLabel,
    row.entityType,
    row.fundLabel,
    row.totalInvested,
    row.statusLabel,
    row.lastActivityLabel,
    row.nextStepLabel,
    row.riskLabel,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}

export function useInvestorsViewModel() {
  const metrics = ref<DashboardMetric[]>([]);
  const rows = ref<InvestorRowModel[]>([]);
  const pipelineDefinitions = ref<PipelineGroupModel[]>([]);
  const filterOptions = ref<InvestorFilterOptionsModel>({
    status: [ALL_STATUSES],
    funds: [ALL_FUNDS],
  });
  const search = ref('');
  const statusFilter = ref(ALL_STATUSES);
  const fundFilter = ref(ALL_FUNDS);
  const mode = ref<InvestorViewMode>('table');
  const loading = ref(false);
  const error = ref<string | null>(null);

  const normalizedSearch = computed(() => search.value.trim().toLowerCase());

  const filteredRows = computed(() =>
    rows.value.filter((row) => {
      const statusMatches =
        statusFilter.value === ALL_STATUSES || row.statusLabel === statusFilter.value;
      const fundMatches = fundFilter.value === ALL_FUNDS || row.fundLabel === fundFilter.value;

      return statusMatches && fundMatches && matchesSearch(row, normalizedSearch.value);
    }),
  );

  const pipelineColumns = computed<PipelineColumnModel[]>(() =>
    pipelineDefinitions.value.map((group) => ({
      ...group,
      rows: filteredRows.value.filter((row) => row.statusLabel === group.statusLabel),
    })),
  );

  const resultCountLabel = computed(() => {
    const count = filteredRows.value.length;
    return `${count} investor${count === 1 ? '' : 's'}`;
  });

  const activeFilterCount = computed(() => {
    let count = 0;

    if (normalizedSearch.value) {
      count += 1;
    }

    if (statusFilter.value !== ALL_STATUSES) {
      count += 1;
    }

    if (fundFilter.value !== ALL_FUNDS) {
      count += 1;
    }

    return count;
  });

  async function refresh() {
    loading.value = true;
    error.value = null;

    try {
      const data = await getInvestorsMock();
      metrics.value = data.metrics;
      rows.value = data.rows;
      pipelineDefinitions.value = data.pipelineGroups;
      filterOptions.value = data.filterOptions;
    } catch {
      error.value = 'Investor mock data could not be loaded.';
    } finally {
      loading.value = false;
    }
  }

  function setMode(nextMode: InvestorViewMode) {
    mode.value = nextMode;
  }

  function resetFilters() {
    search.value = '';
    statusFilter.value = ALL_STATUSES;
    fundFilter.value = ALL_FUNDS;
  }

  return {
    metrics,
    rows,
    filterOptions,
    filteredRows,
    pipelineColumns,
    search,
    statusFilter,
    fundFilter,
    mode,
    loading,
    error,
    resultCountLabel,
    activeFilterCount,
    refresh,
    resetFilters,
    setMode,
  };
}

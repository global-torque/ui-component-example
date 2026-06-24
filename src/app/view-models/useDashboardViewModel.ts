import { computed, ref } from 'vue';

import { getDashboardMock } from '../mock/mockAdminService';
import type {
  ActivityItemModel,
  DashboardMetric,
  FundCardModel,
  TransactionRowModel,
} from '../models';

export function useDashboardViewModel() {
  const metrics = ref<DashboardMetric[]>([]);
  const fundCards = ref<FundCardModel[]>([]);
  const transactions = ref<TransactionRowModel[]>([]);
  const activity = ref<ActivityItemModel[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const hasDashboardData = computed(
    () => metrics.value.length > 0 && fundCards.value.length > 0,
  );

  async function refresh() {
    loading.value = true;
    error.value = null;

    try {
      const data = await getDashboardMock();
      metrics.value = data.metrics;
      fundCards.value = data.funds;
      transactions.value = data.transactions;
      activity.value = data.activity;
    } catch {
      error.value = 'Dashboard mock data could not be loaded.';
    } finally {
      loading.value = false;
    }
  }

  return {
    metrics,
    fundCards,
    transactions,
    activity,
    loading,
    error,
    hasDashboardData,
    refresh,
  };
}

import { describe, expect, it } from 'vitest';

import { useInvestorsViewModel } from '../../src/app/view-models/useInvestorsViewModel';

async function loadedViewModel() {
  const vm = useInvestorsViewModel();
  await vm.refresh();
  return vm;
}

describe('useInvestorsViewModel', () => {
  it('loads display-ready investor rows from the mock service', async () => {
    const vm = await loadedViewModel();

    expect(vm.rows.value[0]).toMatchObject({
      investorLabel: 'Northstar Family Office',
      totalInvested: '$1.2M',
      statusLabel: 'Active',
      lastActivityLabel: 'Subscription confirmed Jun 18, 2026',
    });
  });

  it('searches existing display fields without formatting records', async () => {
    const vm = await loadedViewModel();

    vm.search.value = 'pending documents';

    expect(vm.filteredRows.value.map((row) => row.investorLabel)).toEqual(['Blue Harbor Trust']);
  });

  it('filters by display status and fund labels', async () => {
    const vm = await loadedViewModel();

    vm.statusFilter.value = 'Under review';
    vm.fundFilter.value = 'Redwood Credit Fund';

    expect(vm.filteredRows.value.map((row) => row.investorLabel)).toEqual([
      'Cobalt Advisory Group',
      'Fieldstone Legacy LLC',
    ]);
  });

  it('builds pipeline columns from filtered investor rows', async () => {
    const vm = await loadedViewModel();

    vm.fundFilter.value = 'Tahoe Growth Fund I';

    expect(
      vm.pipelineColumns.value.map((column) => ({
        status: column.statusLabel,
        rows: column.rows.map((row) => row.investorLabel),
      })),
    ).toEqual([
      {
        status: 'Under review',
        rows: [],
      },
      {
        status: 'Pending documents',
        rows: ['Blue Harbor Trust'],
      },
      {
        status: 'Active',
        rows: ['Summit Ridge Partners'],
      },
      {
        status: 'Waitlisted',
        rows: [],
      },
    ]);
  });
});

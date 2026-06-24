import { dashboardMock } from './dashboard.mock';
import { investorsMock } from './investors.mock';
import type { DashboardMockModel, InvestorsMockModel } from '../models';

const MOCK_DELAY_MS = 80;

function cloneMock<T>(payload: T): T {
  return JSON.parse(JSON.stringify(payload)) as T;
}

function resolveMock<T>(payload: T): Promise<T> {
  return new Promise((resolve) => {
    globalThis.setTimeout(() => resolve(cloneMock(payload)), MOCK_DELAY_MS);
  });
}

export function getDashboardMock(): Promise<DashboardMockModel> {
  return resolveMock(dashboardMock);
}

export function getInvestorsMock(): Promise<InvestorsMockModel> {
  return resolveMock(investorsMock);
}

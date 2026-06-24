import type { Tone } from './common';

export interface DashboardMetric {
  label: string;
  value: string;
  note: string;
  tone: Tone;
}

export interface FundCardModel {
  id: string;
  name: string;
  strategy: string;
  aum: string;
  nav: string;
  capacity: string;
  status: string;
  tone: Tone;
}

export interface TransactionRowModel {
  id: string;
  investorLabel: string;
  fundLabel: string;
  amount: string;
  date: string;
  statusLabel: string;
  tone: Tone;
}

export interface ActivityItemModel {
  id: string;
  label: string;
  detail: string;
  timeLabel: string;
  tone: Tone;
}

export interface DashboardMockModel {
  metrics: DashboardMetric[];
  funds: FundCardModel[];
  transactions: TransactionRowModel[];
  activity: ActivityItemModel[];
}

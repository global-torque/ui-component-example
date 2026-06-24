import type { Tone } from './common';
import type { DashboardMetric } from './dashboard';

export interface InvestorRowModel {
  id: string;
  investorLabel: string;
  entityType: string;
  fundLabel: string;
  totalInvested: string;
  statusLabel: string;
  lastActivityLabel: string;
  nextStepLabel: string;
  riskLabel: string;
  tone: Tone;
}

export interface PipelineGroupModel {
  id: string;
  statusLabel: string;
  summaryLabel: string;
  tone: Tone;
}

export interface PipelineColumnModel extends PipelineGroupModel {
  rows: InvestorRowModel[];
}

export interface InvestorFilterOptionsModel {
  status: string[];
  funds: string[];
}

export interface InvestorsMockModel {
  metrics: DashboardMetric[];
  rows: InvestorRowModel[];
  pipelineGroups: PipelineGroupModel[];
  filterOptions: InvestorFilterOptionsModel;
}

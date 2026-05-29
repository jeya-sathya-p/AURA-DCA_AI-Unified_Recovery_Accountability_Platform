
export enum RiskCategory {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export interface RecoveryIntelligenceScore {
  probability: number;
  category: RiskCategory;
  suggestedSLA: string;
  reasoning: string[];
}

export interface DCAPartner {
  id: string;
  name: string;
  rhi: number; // Recovery Health Index 0-100
  successRate: number;
  activeCases: number;
}

export interface CollectionCase {
  id: string;
  customerName: string;
  amount: number;
  daysOverdue: number;
  industry: string;
  region: string;
  ris: RecoveryIntelligenceScore;
  status: 'Pending' | 'Active' | 'Recovered' | 'Written-Off';
  assignedDCAId?: string;
  slaDeadline?: string;
}

export interface DashboardStats {
  totalUnderRecovery: number;
  averageRIS: number;
  overallRecoveryRate: number;
  activeDCAStats: DCAPartner[];
}

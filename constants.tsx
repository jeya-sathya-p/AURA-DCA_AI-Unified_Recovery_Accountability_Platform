
import { DCAPartner, RiskCategory, CollectionCase } from './types';

export const MOCK_DCAS: DCAPartner[] = [
  { id: 'dca-1', name: 'Elite Recoveries', rhi: 92, successRate: 0.85, activeCases: 142 },
  { id: 'dca-2', name: 'Global Debt Solutions', rhi: 78, successRate: 0.72, activeCases: 210 },
  { id: 'dca-3', name: 'Swift Asset Management', rhi: 85, successRate: 0.79, activeCases: 95 },
  { id: 'dca-4', name: 'Secure Credit Partners', rhi: 64, successRate: 0.61, activeCases: 305 },
];

export const MOCK_CASES: CollectionCase[] = [
  {
    id: 'INV-1001',
    customerName: 'TechCorp Solutions',
    amount: 45000,
    daysOverdue: 65,
    industry: 'Technology',
    region: 'North America',
    status: 'Active',
    assignedDCAId: 'dca-1',
    slaDeadline: '2024-06-15',
    ris: {
      probability: 0.82,
      category: RiskCategory.LOW,
      suggestedSLA: 'Standard 30-Day',
      reasoning: ['Strong historical payment profile', 'Moderate debt-to-equity ratio']
    }
  },
  {
    id: 'INV-1002',
    customerName: 'Retail Giant Inc',
    amount: 125000,
    daysOverdue: 120,
    industry: 'Retail',
    region: 'Europe',
    status: 'Pending',
    ris: {
      probability: 0.35,
      category: RiskCategory.HIGH,
      suggestedSLA: 'Aggressive 7-Day Flash',
      reasoning: ['Industry-wide downturn', 'Third consecutive late payment']
    }
  }
];

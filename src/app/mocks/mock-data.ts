export interface DatabaseCard {
  id: string;
  name: string;
  category: 'ASSET' | 'LIABILITY' | 'INTERNAL';
  storage: string;
  users: number;
  backupStatus: string;
  backupState: 'ok' | 'warn';
}

export interface BalanceSheetGroup {
  section: string;
  lines: Array<{ name: string; value: string; note?: 'negative' }>;
  total: string;
}

export const DATABASES_MOCK: DatabaseCard[] = [
  {
    id: 'db-001',
    name: 'PT Kilau Lestari Hanjaya',
    category: 'LIABILITY',
    storage: 'Db External Database - Jan 1, 2024',
    users: 9,
    backupStatus: 'Backup History: 2h ago',
    backupState: 'ok'
  },
  {
    id: 'db-002',
    name: 'TechVentures Ltd',
    category: 'ASSET',
    storage: 'Cloud Managed - Mar 12, 2024',
    users: 24,
    backupStatus: 'No recent backup',
    backupState: 'warn'
  },
  {
    id: 'db-003',
    name: 'Global Finance Hub',
    category: 'INTERNAL',
    storage: 'Local Cluster - Dec 15, 2023',
    users: 5,
    backupStatus: 'Backup Verified: 10m ago',
    backupState: 'ok'
  },
  {
    id: 'db-004',
    name: 'Apex Manufacturing',
    category: 'LIABILITY',
    storage: 'Db Internal SQL - Feb 28, 2024',
    users: 12,
    backupStatus: 'Daily Backup: Success',
    backupState: 'ok'
  },
  {
    id: 'db-005',
    name: 'Zenith Realty Group',
    category: 'ASSET',
    storage: 'Hybrid Ledger - Jan 10, 2024',
    users: 3,
    backupStatus: 'Mirroring Active',
    backupState: 'ok'
  },
  {
    id: 'db-006',
    name: 'Legacy Systems Inc',
    category: 'INTERNAL',
    storage: 'Cold Storage - Oct 1, 2022',
    users: 0,
    backupStatus: 'Immutable Archive',
    backupState: 'ok'
  }
];

export const BALANCE_SHEET_SUMMARY = {
  assets: '$1,250,000.00',
  liabilities: '$450,000.00',
  equity: '$800,000.00',
  period: 'December 2023',
  currency: 'USD ($)',
  method: 'Accrual'
};

export const BALANCE_SHEET_GROUPS: BalanceSheetGroup[] = [
  {
    section: 'ASSETS',
    lines: [
      { name: 'Cash and Cash Equivalents', value: '$650,000.00' },
      { name: 'Accounts Receivable', value: '$150,000.00' },
      { name: 'Inventory', value: '$100,000.00' },
      { name: 'Machinery and Equipment', value: '$250,000.00' },
      { name: 'Accumulated Depreciation', value: '($100,000.00)', note: 'negative' },
      { name: 'Office Property', value: '$200,000.00' }
    ],
    total: '$1,250,000.00'
  },
  {
    section: 'LIABILITIES',
    lines: [
      { name: 'Accounts Payable', value: '$120,000.00' },
      { name: 'Short-term Loans', value: '$80,000.00' },
      { name: 'Mortgages', value: '$250,000.00' }
    ],
    total: '$450,000.00'
  },
  {
    section: 'EQUITY',
    lines: [
      { name: 'Common Stock', value: '$500,000.00' },
      { name: 'Retained Earnings', value: '$300,000.00' }
    ],
    total: '$800,000.00'
  }
];

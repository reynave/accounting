import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type CoaTag = 'ASSET GROUP' | 'ASSET' | 'LIABILITY GROUP' | 'EQUITY GROUP' | 'EQUITY';

interface CoaRow {
  code: string;
  accountName: string;
  accountType: CoaTag;
  balance: string;
  level: 0 | 1;
  expanded?: boolean;
}

@Component({
  selector: 'app-chart-of-accounts-tree-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart-of-accounts-tree-view.component.html',
  styleUrl: './chart-of-accounts-tree-view.component.css'
})
export class ChartOfAccountsTreeViewComponent {
  readonly rows: CoaRow[] = [
    {
      code: '1000',
      accountName: 'Assets',
      accountType: 'ASSET GROUP',
      balance: '$537,400.00',
      level: 0,
      expanded: true
    },
    {
      code: '1000-01',
      accountName: 'Main Operating Cash Account',
      accountType: 'ASSET',
      balance: '$452,000.00',
      level: 1
    },
    {
      code: '1200-15',
      accountName: 'Prepaid Cloud Infrastructure',
      accountType: 'ASSET',
      balance: '$85,400.00',
      level: 1
    },
    {
      code: '2000',
      accountName: 'Liabilities',
      accountType: 'LIABILITY GROUP',
      balance: '$12,450.00',
      level: 0,
      expanded: false
    },
    {
      code: '3000',
      accountName: 'Equity',
      accountType: 'EQUITY GROUP',
      balance: '$1,000,000.00',
      level: 0,
      expanded: true
    },
    {
      code: '3000-05',
      accountName: 'Common Stock Class A',
      accountType: 'EQUITY',
      balance: '$1,000,000.00',
      level: 1
    }
  ];

  readonly totalCount = 142;

  getTypeClass(tag: CoaTag): string {
    if (tag === 'ASSET GROUP' || tag === 'ASSET') {
      return 'badge-asset';
    }
    if (tag === 'LIABILITY GROUP') {
      return 'badge-liability';
    }
    return 'badge-equity';
  }
}

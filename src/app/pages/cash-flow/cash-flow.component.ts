import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cash-flow',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cash-flow.component.html'
})
export class CashFlowComponent {
  readonly sections = [
    {
      title: 'Operating Activities',
      rows: [
        { label: 'Net Income', amount: '$210,000.00' },
        { label: 'Depreciation', amount: '$25,000.00' },
        { label: 'Accounts Receivable Changes', amount: '($15,000.00)' }
      ],
      total: '$220,000.00'
    },
    {
      title: 'Investing Activities',
      rows: [
        { label: 'Purchase of Equipment', amount: '($70,000.00)' },
        { label: 'Asset Disposal', amount: '$12,000.00' }
      ],
      total: '($58,000.00)'
    },
    {
      title: 'Financing Activities',
      rows: [
        { label: 'Loan Proceeds', amount: '$50,000.00' },
        { label: 'Dividend Paid', amount: '($20,000.00)' }
      ],
      total: '$30,000.00'
    }
  ];
}

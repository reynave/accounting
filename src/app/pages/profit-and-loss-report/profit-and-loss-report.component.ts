import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-profit-and-loss-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profit-and-loss-report.component.html'
})
export class ProfitAndLossReportComponent {
  readonly rows = [
    { section: 'Revenue', label: 'Product Sales', amount: '$425,000.00' },
    { section: 'Revenue', label: 'Service Income', amount: '$62,000.00' },
    { section: 'COGS', label: 'Material Cost', amount: '($140,000.00)' },
    { section: 'Operating Expense', label: 'Salary Expense', amount: '($90,000.00)' },
    { section: 'Operating Expense', label: 'Office Expense', amount: '($18,500.00)' }
  ];

  readonly netProfit = '$238,500.00';
}

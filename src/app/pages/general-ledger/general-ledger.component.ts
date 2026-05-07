import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-general-ledger',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './general-ledger.component.html'
})
export class GeneralLedgerComponent {
  readonly entries = [
    { date: '2026-01-02', account: 'Cash', debit: '$8,500.00', credit: '-', ref: 'GL-0001' },
    { date: '2026-01-02', account: 'Sales Revenue', debit: '-', credit: '$8,500.00', ref: 'GL-0001' },
    { date: '2026-01-05', account: 'Office Supplies', debit: '$1,250.00', credit: '-', ref: 'GL-0002' },
    { date: '2026-01-05', account: 'Cash', debit: '-', credit: '$1,250.00', ref: 'GL-0002' }
  ];

  private databaseId = 'default';

  constructor(private readonly route: ActivatedRoute, private readonly router: Router) {
    this.route.parent?.paramMap.subscribe((params) => {
      this.databaseId = params.get('databaseId') ?? 'default';
    });
  }

  openEntry(ref: string): void {
    this.router.navigate(['/app', this.databaseId, 'journal-entry'], {
      state: { ref }
    });
  }

  addJournal(): void {
    this.router.navigate(['/app', this.databaseId, 'journal-entry']);
  }
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbDatepickerModule, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';

export interface LineItem {
  account: string;
  description: string;
  debit: number;
  credit: number;
}

@Component({
  selector: 'app-journal-entry',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbDatepickerModule],
  templateUrl: './journal-entry.component.html'
})
export class JournalEntryComponent {
  transactionDate: NgbDateStruct = { year: 2023, month: 11, day: 24 };
  referenceNumber = 'JE-2023-0042';
  journalCategory = 'Standard Accrual';
  entryDescription = 'Monthly equipment lease adjustment for the Western Regional Office.';

  readonly categories = ['Standard Accrual', 'Cash Basis', 'Adjusting Entry', 'Closing Entry'];
  readonly branches = ['Head Office', 'Branch Jakarta', 'Branch Surabaya', 'Branch Bandung', 'Branch Medan'];
  selectedBranch = 'Head Office';

  lineItems: LineItem[] = [
    { account: '6200 · Office Equipment Le', description: 'Regional office xerox lease', debit: 1250, credit: 0 },
    { account: '2100 · Accounts Payable', description: 'Lease liability adjustment', debit: 0, credit: 1200 }
  ];

  private databaseId = 'default';

  constructor(private readonly router: Router, private readonly route: ActivatedRoute) {
    this.route.parent?.paramMap.subscribe(p => {
      this.databaseId = p.get('databaseId') ?? 'default';
    });
  }

  get totalDebits(): number {
    return this.lineItems.reduce((s, r) => s + (r.debit || 0), 0);
  }

  get totalCredits(): number {
    return this.lineItems.reduce((s, r) => s + (r.credit || 0), 0);
  }

  get difference(): number {
    return Math.abs(this.totalDebits - this.totalCredits);
  }

  get isBalanced(): boolean {
    return this.totalDebits === this.totalCredits;
  }

  addLine(): void {
    this.lineItems.push({ account: '', description: '', debit: 0, credit: 0 });
  }

  removeLine(index: number): void {
    this.lineItems.splice(index, 1);
  }

  cancelEntry(): void {
    this.router.navigate(['/app', this.databaseId, 'general-ledger']);
  }

  saveAsDraft(): void {
    console.log('Saving as Draft', this.referenceNumber);
  }

  postTransaction(): void {
    console.log('Posting Transaction', this.referenceNumber);
  }

  formatCurrency(val: number): string {
    return val > 0 ? val.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '0.00';
  }
}

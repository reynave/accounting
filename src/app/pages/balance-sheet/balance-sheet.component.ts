import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BALANCE_SHEET_GROUPS, BALANCE_SHEET_SUMMARY } from '../../mocks/mock-data';

@Component({
  selector: 'app-balance-sheet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './balance-sheet.component.html'
})
export class BalanceSheetComponent {
  readonly summary = BALANCE_SHEET_SUMMARY;
  readonly groups = BALANCE_SHEET_GROUPS;

  databaseId?: string | null = null;
  databaseName?: string | null = null;

  constructor(private readonly route: ActivatedRoute, private readonly router: Router) {
    // Read parent route param because routing now uses /app/:databaseId/balance-sheet
    this.route.parent?.paramMap.subscribe((params) => {
      this.databaseId = params.get('databaseId');
    });

    // Try to read navigation state (only present when navigated via Router.navigate)
    const nav = this.router.getCurrentNavigation?.();
    if (nav?.extras?.state && (nav.extras.state as any).databaseName) {
      this.databaseName = (nav.extras.state as any).databaseName;
    } else if ((history && (history.state as any)?.databaseName)) {
      // Fallback to history.state for page reloads
      this.databaseName = (history.state as any).databaseName;
    }
  }
}

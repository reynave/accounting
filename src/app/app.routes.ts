import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { loginRedirectGuard } from './core/guards/login-redirect.guard';
import { AppShellComponent } from './layout/app-shell.component';
import { BalanceSheetComponent } from './pages/balance-sheet/balance-sheet.component';
import { CashFlowComponent } from './pages/cash-flow/cash-flow.component';
import { ChartOfAccountsTreeViewComponent } from './pages/chart-of-accounts-tree-view/chart-of-accounts-tree-view.component';
import { DatabasesComponent } from './pages/databases/databases.component';
import { GeneralLedgerComponent } from './pages/general-ledger/general-ledger.component';
import { JournalEntryComponent } from './pages/journal-entry/journal-entry.component';
import { LoginComponent } from './pages/login/login.component';
import { ProfitAndLossReportComponent } from './pages/profit-and-loss-report/profit-and-loss-report.component';

export const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		redirectTo: 'login'
	},
	{
		path: 'login',
		canActivate: [loginRedirectGuard],
		component: LoginComponent
	},
	{
		path: 'databases',
		canActivate: [authGuard],
		component: DatabasesComponent
	},
	{
		path: 'app/:databaseId',
		canActivate: [authGuard],
		component: AppShellComponent,
		children: [
			{
				path: '',
				pathMatch: 'full',
				redirectTo: 'balance-sheet',
			},
			{
				path: 'balance-sheet',
				component: BalanceSheetComponent
			},
			{
				path: 'general-ledger',
				component: GeneralLedgerComponent
			},
			{
				path: 'journal-entry',
				component: JournalEntryComponent
			},
			{
				path: 'chart-of-accounts-tree-view',
				component: ChartOfAccountsTreeViewComponent
			},
			{
				path: 'cash-flow',
				component: CashFlowComponent
			},
			{
				path: 'profit-and-loss-report',
				component: ProfitAndLossReportComponent
			}
		]
	},
	{
		path: '**',
		redirectTo: 'login'
	}
];

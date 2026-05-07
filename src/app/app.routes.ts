import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { loginRedirectGuard } from './core/guards/login-redirect.guard';
import { AppShellComponent } from './layout/app-shell.component';
import { BalanceSheetComponent } from './pages/balance-sheet/balance-sheet.component';
import { DatabasesComponent } from './pages/databases/databases.component';
import { LoginComponent } from './pages/login/login.component';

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
		path: 'app',
		canActivate: [authGuard],
		component: AppShellComponent,
		children: [
			{
				path: '',
				pathMatch: 'full',
				redirectTo: ':databaseId/balance-sheet',
                
			},
			{
				path: ':databaseId/balance-sheet',
				component: BalanceSheetComponent
			}
		]
	},
	{
		path: '**',
		redirectTo: 'login'
	}
];

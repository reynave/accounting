import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MockAuthService } from '../../core/services/mock-auth.service';
import { DATABASES_MOCK } from '../../mocks/mock-data';

@Component({
  selector: 'app-databases',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './databases.component.html'
})
export class DatabasesComponent {
  keyword = '';
  readonly databases = DATABASES_MOCK;

  constructor(
    readonly authService: MockAuthService,
    private readonly router: Router
  ) {}

  get filteredDatabases() {
    const lookup = this.keyword.trim().toLowerCase();
    if (!lookup) {
      return this.databases;
    }

    return this.databases.filter((item) => item.name.toLowerCase().includes(lookup));
  }

  enterWorkspace(databaseId: string): void {
    const db = this.databases.find((d) => d.id === databaseId);
    console.log('Entering database', databaseId, db?.name);
    this.router.navigate(['/app', databaseId, 'balance-sheet'], {
      state: { databaseName: db?.name }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

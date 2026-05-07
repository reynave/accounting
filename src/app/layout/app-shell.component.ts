import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
    ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs/operators';
import { MockAuthService } from '../core/services/mock-auth.service';
 

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app-shell.component.html',
})
export class AppShellComponent implements OnInit {
  databaseId = 'default';
  activeNav = '';

  // Map child routes back to their parent nav segment
  private readonly navGroupMap: Record<string, string> = {
    'journal-entry': 'general-ledger'
  };

  constructor(
    readonly authService: MockAuthService,
    private readonly activatedRoute: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.databaseId = this.activatedRoute.snapshot.paramMap.get('databaseId') ?? 'default';

    this.activatedRoute.paramMap.subscribe((params) => {
      this.databaseId = params.get('databaseId') ?? 'default';
    });

    this.activeNav = this.resolveActiveNav(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.activeNav = this.resolveActiveNav(e.urlAfterRedirects);
      });
  }

  private resolveActiveNav(url: string): string {
    const last = url.split('/').pop()?.split('?')[0] ?? '';
    return this.navGroupMap[last] ?? last;
  }

  isNavActive(segment: string): boolean {
    return this.activeNav === segment;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

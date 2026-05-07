import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
    ActivatedRoute,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { MockAuthService } from '../core/services/mock-auth.service';
 

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app-shell.component.html',
})
export class AppShellComponent implements OnInit {
  databaseId = 'default';

  constructor(
    readonly authService: MockAuthService,
    private readonly activatedRoute: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.databaseId =  this.activatedRoute.firstChild?.snapshot.paramMap.get('databaseId') ?? 'default';

    this.activatedRoute.firstChild?.paramMap.subscribe((params) => {
      this.databaseId = params.get('databaseId') ?? 'default';
    });

    console.log('AppShell initialized with databaseId:', this.databaseId);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

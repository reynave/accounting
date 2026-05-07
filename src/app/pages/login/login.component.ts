import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MockAuthService } from '../../core/services/mock-auth.service';

interface LoginForm {
  email: string;
  password: string;
  remember: boolean;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  form: LoginForm = {
    email: '',
    password: '',
    remember: true
  };

  submitting = false;
  errorMessage = '';

  constructor(
    private readonly authService: MockAuthService,
    private readonly router: Router
  ) {}

  submit(): void {
    this.submitting = true;
    this.errorMessage = '';

    const isValid = this.authService.login({
      email: this.form.email,
      password: this.form.password
    });

    if (!isValid) {
      this.errorMessage = 'Invalid email or password. Use a valid email and minimum 4-character password.';
      this.submitting = false;
      return;
    }

    this.router.navigate(['/databases']);
  }
}

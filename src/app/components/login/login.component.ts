import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  credentials = { email: '', password: '' };
  loading = false;
  errors: any[] = [];

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.errors = [];

    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.router.navigate(['/products']);
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 400) {
          if (Array.isArray(err.error)) {
            this.errors = err.error;
          } else {
            this.errors = [err.error];
          }
        } else {
          this.errors = [
            { field: 'General', messages: ['An unexpected error occurred.'] },
          ];
        }
      },
    });
  }
}

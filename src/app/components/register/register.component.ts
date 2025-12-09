import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  userData = {
    userName: '',
    email: '',
    password: '',
    confirmPassword: '',
  };
  loading = false;
  errors: any[] = [];

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.errors = [];

    this.authService.register(this.userData).subscribe({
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

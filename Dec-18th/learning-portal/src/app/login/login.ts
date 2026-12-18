import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
})
export class Login {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  username = '';
  password = '';
  error = '';

  login(): void {
    if (this.auth.login(this.username, this.password)) {
      this.password = '';
      this.error = '';
      void this.router.navigate(['/dashboard']);
    } else {
      this.password = '';
      this.error = 'Invalid username or password.';
    }
  }
}

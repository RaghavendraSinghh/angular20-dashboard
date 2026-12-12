import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DataService } from '../core/data.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Welcome Back</h2>
        <p class="subtitle">Sign in to access your Angular 20 Dashboard</p>
        
        @if (errorMsg()) {
          <div class="error">{{ errorMsg() }}</div>
        }

        <form (ngSubmit)="handleLogin()">
          <div class="field">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" placeholder="admin@gmail.com" required />
          </div>
          <div class="field">
            <label>Password</label>
            <input type="password" [(ngModel)]="password" name="password" placeholder="123456" required />
          </div>
          <button type="submit" class="btn-submit">Login</button>
        </form>

        <p class="hint">Demo Login: <b>admin&#64;gmail.com</b> / <b>123456</b></p>
        <p class="switch">Don't have an account? <a routerLink="/register">Register here</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #4f46e5, #06b6d4); }
    .auth-card { background: white; padding: 36px; border-radius: 16px; width: 380px; box-shadow: 0 10px 25px rgba(0,0,0,0.15); }
    h2 { margin: 0 0 6px; color: #1e293b; }
    .subtitle { color: #64748b; font-size: 14px; margin-bottom: 20px; }
    .field { margin-bottom: 16px; display: flex; flex-direction: column; gap: 6px; }
    input { padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; }
    .btn-submit { width: 100%; padding: 12px; background: #4f46e5; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; }
    .btn-submit:hover { background: #4338ca; }
    .error { background: #fee2e2; color: #dc2626; padding: 10px; border-radius: 8px; margin-bottom: 14px; font-size: 14px; }
    .hint { font-size: 12px; color: #64748b; text-align: center; margin-top: 14px; }
    .switch { text-align: center; font-size: 14px; margin-top: 12px; }
    a { color: #4f46e5; text-decoration: none; font-weight: 600; }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  errorMsg = signal('');

  constructor(private dataService: DataService, private router: Router) {}

  handleLogin() {
    if (this.dataService.login(this.email, this.password)) {
      this.router.navigate(['/dashboard/overview']);
    } else {
      this.errorMsg.set('Invalid credentials! Try demo login.');
    }
  }
}

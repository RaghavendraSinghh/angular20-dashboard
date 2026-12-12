import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DataService } from '../core/data.service';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="layout">
      <aside class="sidebar">
        <div class="brand">⚡ AdminPro 20</div>
        <nav>
          <a routerLink="overview" routerLinkActive="active">📊 Overview</a>
          <a routerLink="users" routerLinkActive="active">👥 Users CRUD</a>
          <a routerLink="products" routerLinkActive="active">📦 Products CRUD</a>
          <a routerLink="orders" routerLinkActive="active">🛒 Orders CRUD</a>
        </nav>
      </aside>

      <div class="main-wrapper">
        <header class="topbar">
          <span>Welcome, <b>{{ dataService.currentUser()?.name }}</b></span>
          <button class="btn-logout" (click)="dataService.logout()">Logout</button>
        </header>

        <main class="content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styles: [`
    .layout { display: flex; min-height: 100vh; background: #f1f5f9; font-family: system-ui, sans-serif; }
    .sidebar { width: 240px; background: #1e293b; color: white; padding: 20px; display: flex; flex-direction: column; }
    .brand { font-size: 22px; font-weight: 700; margin-bottom: 30px; color: #38bdf8; }
    nav { display: flex; flex-direction: column; gap: 8px; }
    nav a { color: #cbd5e1; text-decoration: none; padding: 12px 16px; border-radius: 8px; transition: 0.2s; }
    nav a:hover, nav a.active { background: #334155; color: white; font-weight: 600; }
    .main-wrapper { flex: 1; display: flex; flex-direction: column; }
    .topbar { background: white; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
    .btn-logout { background: #ef4444; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: 500; }
    .content { padding: 24px; flex: 1; }
  `]
})
export class DashboardLayoutComponent {
  constructor(public dataService: DataService) {}
}

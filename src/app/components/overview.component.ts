import { Component } from '@angular/core';
import { DataService } from '../core/data.service';
import { SmartTableComponent, ColumnDef } from '../shared/smart-table.component';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [SmartTableComponent],
  template: `
    <div class="stats-grid">
      <div class="stat-card blue">
        <h4>Total Users</h4>
        <p>{{ dataService.users().length }}</p>
      </div>
      <div class="stat-card purple">
        <h4>Total Products</h4>
        <p>{{ dataService.products().length }}</p>
      </div>
      <div class="stat-card green">
        <h4>Total Orders</h4>
        <p>{{ dataService.orders().length }}</p>
      </div>
    </div>

    <app-smart-table
      title="Recent System Logs (CRUD + Search/Sort/Pagination)"
      [data]="dataService.activities()"
      [columns]="cols"
      (onSave)="saveLog($event)"
      (onDelete)="deleteLog($event)"
    />
  `,
  styles: [`
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 24px; }
    .stat-card { padding: 20px; border-radius: 12px; color: white; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
    .stat-card h4 { margin: 0 0 8px; font-weight: 500; opacity: 0.9; }
    .stat-card p { margin: 0; font-size: 28px; font-weight: 700; }
    .blue { background: linear-gradient(135deg, #3b82f6, #2563eb); }
    .purple { background: linear-gradient(135deg, #8b5cf6, #6d28d9); }
    .green { background: linear-gradient(135deg, #10b981, #059669); }
  `]
})
export class OverviewComponent {
  cols: ColumnDef[] = [
    { key: 'id', label: 'ID' },
    { key: 'action', label: 'Activity' },
    { key: 'module', label: 'Module', type: 'select', options: ['Users', 'Products', 'Orders'] },
    { key: 'user', label: 'Performed By' },
    { key: 'time', label: 'Time' }
  ];

  constructor(public dataService: DataService) {}

  saveLog(item: any) {
    this.dataService.activities.update(list =>
      item.id ? list.map(x => x.id === item.id ? item : x) : [{ ...item, id: Date.now() }, ...list]
    );
  }

  deleteLog(id: number) {
    this.dataService.activities.update(list => list.filter(x => x.id !== id));
  }
}

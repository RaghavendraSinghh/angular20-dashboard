import { Component } from '@angular/core';
import { DataService } from '../core/data.service';
import { SmartTableComponent, ColumnDef } from '../shared/smart-table.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [SmartTableComponent],
  template: `
    <app-smart-table
      title="Users Management"
      [data]="dataService.users()"
      [columns]="cols"
      (onSave)="saveUser($event)"
      (onDelete)="deleteUser($event)"
    />
  `
})
export class UsersComponent {
  cols: ColumnDef[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Full Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role', type: 'select', options: ['Admin', 'Editor', 'User'] },
    { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] }
  ];

  constructor(public dataService: DataService) {}

  saveUser(user: any) {
    this.dataService.users.update(list =>
      user.id ? list.map(u => u.id === user.id ? user : u) : [{ ...user, id: list.length + 1 }, ...list]
    );
  }

  deleteUser(id: number) {
    this.dataService.users.update(list => list.filter(u => u.id !== id));
  }
}

import { Component } from '@angular/core';
import { DataService } from '../core/data.service';
import { SmartTableComponent, ColumnDef } from '../shared/smart-table.component';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [SmartTableComponent],
  template: `
    <app-smart-table
      title="Customer Orders"
      [data]="dataService.orders()"
      [columns]="cols"
      (onSave)="saveOrder($event)"
      (onDelete)="deleteOrder($event)"
    />
  `
})
export class OrdersComponent {
  cols: ColumnDef[] = [
    { key: 'id', label: 'Order ID' },
    { key: 'customer', label: 'Customer Name' },
    { key: 'product', label: 'Product' },
    { key: 'amount', label: 'Amount (₹)', type: 'number' },
    { key: 'status', label: 'Status', type: 'select', options: ['Pending', 'Shipped', 'Delivered', 'Cancelled'] }
  ];

  constructor(public dataService: DataService) {}

  saveOrder(order: any) {
    this.dataService.orders.update(list =>
      order.id ? list.map(o => o.id === order.id ? order : o) : [{ ...order, id: 5000 + list.length + 1 }, ...list]
    );
  }

  deleteOrder(id: number) {
    this.dataService.orders.update(list => list.filter(o => o.id !== id));
  }
}

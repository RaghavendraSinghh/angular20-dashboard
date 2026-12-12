import { Component } from '@angular/core';
import { DataService } from '../core/data.service';
import { SmartTableComponent, ColumnDef } from '../shared/smart-table.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [SmartTableComponent],
  template: `
    <app-smart-table
      title="Products Inventory"
      [data]="dataService.products()"
      [columns]="cols"
      (onSave)="saveProduct($event)"
      (onDelete)="deleteProduct($event)"
    />
  `
})
export class ProductsComponent {
  cols: ColumnDef[] = [
    { key: 'id', label: 'Product ID' },
    { key: 'title', label: 'Product Name' },
    { key: 'category', label: 'Category', type: 'select', options: ['Laptop', 'Mobile', 'Audio', 'Monitor', 'Accessories'] },
    { key: 'price', label: 'Price (₹)', type: 'number' },
    { key: 'stock', label: 'Stock', type: 'number' }
  ];

  constructor(public dataService: DataService) {}

  saveProduct(prod: any) {
    this.dataService.products.update(list =>
      prod.id ? list.map(p => p.id === prod.id ? prod : p) : [{ ...prod, id: 100 + list.length + 1 }, ...list]
    );
  }

  deleteProduct(id: number) {
    this.dataService.products.update(list => list.filter(p => p.id !== id));
  }
}

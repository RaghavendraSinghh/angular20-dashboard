import { Component, input, output, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ColumnDef {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'select';
  options?: string[];
}

@Component({
  selector: 'app-smart-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="table-card">
      <div class="table-header">
        <h3>{{ title() }}</h3>
        <div class="controls">
          <input 
            type="text" 
            placeholder="Search records..." 
            [ngModel]="searchQuery()" 
            (ngModelChange)="onSearch($event)"
            class="search-input"
          />
          @if (allowCrud()) {
            <button class="btn-primary" (click)="openAddModal()">+ Add New</button>
          }
        </div>
      </div>

      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              @for (col of columns(); track col.key) {
                <th (click)="toggleSort(col.key)" class="sortable">
                  {{ col.label }}
                  @if (sortKey() === col.key) {
                    <span>{{ sortAsc() ? '▲' : '▼' }}</span>
                  }
                </th>
              }
              @if (allowCrud()) {
                <th>Actions</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of paginatedData(); track row.id) {
              <tr>
                @for (col of columns(); track col.key) {
                  <td>{{ row[col.key] }}</td>
                }
                @if (allowCrud()) {
                  <td class="actions">
                    <button class="btn-edit" (click)="openEditModal(row)">Edit</button>
                    <button class="btn-delete" (click)="onDelete.emit(row.id)">Delete</button>
                  </td>
                }
              </tr>
            } @empty {
              <tr>
                <td [attr.colspan]="columns().length + 1" class="empty">No matching records found.</td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="pagination-bar">
        <span>Showing {{ paginatedData().length }} of {{ filteredAndSortedData().length }} entries</span>
        <div class="page-buttons">
          <button [disabled]="currentPage() === 1" (click)="currentPage.set(currentPage() - 1)">Prev</button>
          <span>Page {{ currentPage() }} of {{ totalPages() || 1 }}</span>
          <button [disabled]="currentPage() >= totalPages()" (click)="currentPage.set(currentPage() + 1)">Next</button>
        </div>
      </div>

      @if (showModal()) {
        <div class="modal-backdrop">
          <div class="modal-box">
            <h4>{{ isEditMode() ? 'Edit Record' : 'Add New Record' }}</h4>
            <form (ngSubmit)="saveForm()">
              @for (col of columns(); track col.key) {
                @if (col.key !== 'id') {
                  <div class="form-group">
                    <label>{{ col.label }}</label>
                    @if (col.type === 'select') {
                      <select [(ngModel)]="formData[col.key]" [name]="col.key" required>
                        @for (opt of col.options; track opt) {
                          <option [value]="opt">{{ opt }}</option>
                        }
                      </select>
                    } @else {
                      <input 
                        [type]="col.type || 'text'" 
                        [(ngModel)]="formData[col.key]" 
                        [name]="col.key" 
                        required 
                      />
                    }
                  </div>
                }
              }
              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="showModal.set(false)">Cancel</button>
                <button type="submit" class="btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .table-card { background: #fff; border-radius: 12px; padding: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .table-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px; }
    .controls { display: flex; gap: 10px; }
    .search-input { padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; outline: none; }
    .table-responsive { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; text-align: left; }
    th, td { padding: 12px 15px; border-bottom: 1px solid #e2e8f0; }
    th { background: #f8fafc; font-weight: 600; color: #334155; user-select: none; }
    th.sortable { cursor: pointer; }
    th.sortable:hover { background: #f1f5f9; }
    .actions { display: flex; gap: 8px; }
    button { cursor: pointer; border: none; border-radius: 6px; padding: 6px 12px; font-weight: 500; transition: 0.2s; }
    .btn-primary { background: #4f46e5; color: white; }
    .btn-primary:hover { background: #4338ca; }
    .btn-edit { background: #e0e7ff; color: #4f46e5; }
    .btn-delete { background: #fee2e2; color: #dc2626; }
    .btn-cancel { background: #e2e8f0; color: #334155; }
    .pagination-bar { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; font-size: 14px; color: #64748b; }
    .page-buttons { display: flex; align-items: center; gap: 10px; }
    .page-buttons button:disabled { opacity: 0.5; cursor: not-allowed; }
    .empty { text-align: center; color: #94a3b8; padding: 24px; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal-box { background: white; padding: 24px; border-radius: 12px; width: 400px; max-width: 90%; }
    .form-group { margin-bottom: 12px; display: flex; flex-direction: column; gap: 4px; }
    .form-group input, .form-group select { padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 16px; }
  `]
})
export class SmartTableComponent {
  title = input.required<string>();
  data = input.required<any[]>();
  columns = input.required<ColumnDef[]>();
  allowCrud = input<boolean>(true);
  pageSize = input<number>(4);

  onSave = output<any>();
  onDelete = output<number>();

  searchQuery = signal('');
  sortKey = signal('');
  sortAsc = signal(true);
  currentPage = signal(1);

  showModal = signal(false);
  isEditMode = signal(false);
  formData: any = {};

  filteredAndSortedData = computed(() => {
    let items = [...this.data()];
    const query = this.searchQuery().toLowerCase().trim();

    if (query) {
      items = items.filter(row =>
        Object.values(row).some(val => String(val).toLowerCase().includes(query))
      );
    }

    if (this.sortKey()) {
      const key = this.sortKey();
      const dir = this.sortAsc() ? 1 : -1;
      items.sort((a, b) => (a[key] > b[key] ? dir : a[key] < b[key] ? -dir : 0));
    }

    return items;
  });

  totalPages = computed(() => Math.ceil(this.filteredAndSortedData().length / this.pageSize()));

  paginatedData = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.filteredAndSortedData().slice(start, start + this.pageSize());
  });

  onSearch(val: string) {
    this.searchQuery.set(val);
    this.currentPage.set(1);
  }

  toggleSort(key: string) {
    if (this.sortKey() === key) {
      this.sortAsc.set(!this.sortAsc());
    } else {
      this.sortKey.set(key);
      this.sortAsc.set(true);
    }
  }

  openAddModal() {
    this.isEditMode.set(false);
    this.formData = {};
    this.columns().forEach(c => {
      if (c.type === 'select' && c.options?.length) this.formData[c.key] = c.options[0];
    });
    this.showModal.set(true);
  }

  openEditModal(row: any) {
    this.isEditMode.set(true);
    this.formData = { ...row };
    this.showModal.set(true);
  }

  saveForm() {
    this.onSave.emit({ ...this.formData });
    this.showModal.set(false);
  }
}

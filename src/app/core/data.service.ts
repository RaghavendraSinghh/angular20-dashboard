import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class DataService {
  currentUser = signal<any>(JSON.parse(localStorage.getItem('user') || 'null'));

  users = signal<any[]>([
    { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Priya Verma', email: 'priya@example.com', role: 'Editor', status: 'Active' },
    { id: 3, name: 'Amit Singh', email: 'amit@example.com', role: 'User', status: 'Inactive' },
    { id: 4, name: 'Sneha Gupta', email: 'sneha@example.com', role: 'User', status: 'Active' },
    { id: 5, name: 'Vikram Das', email: 'vikram@example.com', role: 'Editor', status: 'Active' },
    { id: 6, name: 'Neha Roy', email: 'neha@example.com', role: 'User', status: 'Inactive' },
  ]);

  products = signal<any[]>([
    { id: 101, title: 'MacBook Pro M3', category: 'Laptop', price: 185000, stock: 12 },
    { id: 102, title: 'iPhone 16 Pro', category: 'Mobile', price: 119900, stock: 25 },
    { id: 103, title: 'Sony WH-1000XM5', category: 'Audio', price: 29990, stock: 40 },
    { id: 104, title: 'Dell UltraSharp 27', category: 'Monitor', price: 45000, stock: 8 },
    { id: 105, title: 'Keychron K2 Pro', category: 'Accessories', price: 9500, stock: 30 },
  ]);

  orders = signal<any[]>([
    { id: 5001, customer: 'Rahul Sharma', product: 'MacBook Pro M3', amount: 185000, status: 'Delivered' },
    { id: 5002, customer: 'Priya Verma', product: 'iPhone 16 Pro', amount: 119900, status: 'Shipped' },
    { id: 5003, customer: 'Amit Singh', product: 'Sony WH-1000XM5', amount: 29990, status: 'Pending' },
    { id: 5004, customer: 'Sneha Gupta', product: 'Keychron K2 Pro', amount: 9500, status: 'Delivered' },
  ]);

  activities = signal<any[]>([
    { id: 1, action: 'New User Registered', module: 'Users', user: 'Sneha Gupta', time: '2 mins ago' },
    { id: 2, action: 'Order #5002 Shipped', module: 'Orders', user: 'Admin', time: '15 mins ago' },
    { id: 3, action: 'Stock Updated', module: 'Products', user: 'Priya Verma', time: '1 hour ago' },
    { id: 4, action: 'Role Changed to Editor', module: 'Users', user: 'Admin', time: '3 hours ago' },
  ]);

  constructor(private router: Router) {}

  register(user: any) {
    const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
    registeredUsers.push(user);
    localStorage.setItem('registered_users', JSON.stringify(registeredUsers));
  }

  login(email: string, password: string): boolean {
    const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const found = registeredUsers.find((u: any) => u.email === email && u.password === password);
    
    if (found || (email === 'admin@gmail.com' && password === '123456')) {
      const userData = found || { name: 'Admin User', email: 'admin@gmail.com' };
      localStorage.setItem('user', JSON.stringify(userData));
      this.currentUser.set(userData);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }
}

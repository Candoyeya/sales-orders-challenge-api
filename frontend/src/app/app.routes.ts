import { Routes } from '@angular/router';
import { ItemForm } from './features/item-form/item-form';
import { OrderForm } from './features/order-form/order-form';

export const routes: Routes = [
  { path: 'items', component: ItemForm },
  { path: 'orders', component: OrderForm },
];

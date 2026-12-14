import { Routes } from '@angular/router';
import { ItemForm } from './features/item-form/item-form';
import { OrderForm } from './features/order-form/order-form';
import { OrderQuery } from './features/order-query/order-query';

export const routes: Routes = [
  { path: 'items', component: ItemForm },
  { path: 'orders', component: OrderForm },
  { path: 'orders-query', component: OrderQuery },
];

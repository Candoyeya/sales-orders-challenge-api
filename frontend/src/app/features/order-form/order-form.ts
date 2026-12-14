import { Component, inject, OnInit, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemService } from '../../core/services/item.service';
import { OrderService } from '../../core/services/order.service';
import { Item } from '../../core/models/item';
import { CreateOrderPayload, Order } from '../../core/models/order';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-order-form',
  styleUrl: './order-form.css',
  templateUrl: './order-form.html',
})
export class OrderForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly itemService = inject(ItemService);
  private readonly orderService = inject(OrderService);

  ngOnInit() {
    this.itemService.list().subscribe((items) => {
      this.items.set(items);
    });
  }

  items = signal<Item[]>([]);
  createdOrder = signal<Order | null>(null);
  error = signal(false);

  form = this.fb.nonNullable.group({
    customerName: ['', Validators.required],
    items: this.fb.array([this.createItemForm()]),
  });

  private createItemForm() {
    return this.fb.group({
      itemId: [null as number | null, Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
    });
  }

  get itemRows(): FormArray {
    return this.form.get('items') as FormArray;
  }

  addItemRow() {
    this.itemRows.push(this.createItemForm());
  }

  removeItemRow(index: number) {
    this.itemRows.removeAt(index);
  }

  submit() {
    if (this.form.invalid) {
      return;
    }

    const value = this.form.getRawValue();
    const payload: CreateOrderPayload = {
      customerName: value.customerName,
      items: value.items.map((row) => ({
        itemId: Number(row.itemId),
        quantity: Number(row.quantity),
      })),
    };

    this.orderService.create(payload).subscribe({
      next: (order) => {
        this.createdOrder.set(order);
        this.error.set(false);
      },
      error: () => {
        this.createdOrder.set(null);
        this.error.set(true);
      },
    });
  }
}

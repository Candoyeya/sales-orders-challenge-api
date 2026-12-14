import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { OrderService } from '../../core/services/order.service';
import { Order } from '../../core/models/order';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-order-query',
  styleUrl: './order-query.css',
  templateUrl: './order-query.html',
})
export class OrderQuery implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly orderService = inject(OrderService);

  ngOnInit() {
    this.search();
  }

  filters = this.fb.nonNullable.group({
    createdFrom: [''],
    createdTo: [''],
    status: ['all'],
  });

  results = signal<Order[]>([]);
  expandedId = signal<number | null>(null);

  search() {
    const { createdFrom, createdTo, status } = this.filters.getRawValue();

    this.orderService.list({ createdFrom, createdTo }).subscribe((orders) => {
      const filtered = orders.filter((order) => {
        if (status === 'active') return order.cancelledAt === null;
        if (status === 'cancelled') return order.cancelledAt !== null;
        return true;
      });
      this.results.set(filtered);
    });
  }

  toggleExpand(id: number) {
    this.expandedId.update((current) => (current === id ? null : id));
  }
}

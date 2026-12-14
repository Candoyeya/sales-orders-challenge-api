import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api-config';
import { CreateOrderPayload, Order } from '../models/order';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);

  create(payload: CreateOrderPayload): Observable<Order> {
    return this.http.post<Order>(`${API_BASE_URL}/orders`, payload);
  }

  list(params: { createdFrom?: string; createdTo?: string }): Observable<Order[]> {
    let httpParams = new HttpParams();
    if (params.createdFrom) {
      httpParams = httpParams.set('createdFrom', params.createdFrom);
    }
    if (params.createdTo) {
      httpParams = httpParams.set('createdTo', params.createdTo);
    }

    return this.http.get<Order[]>(`${API_BASE_URL}/orders`, { params: httpParams });
  }
}

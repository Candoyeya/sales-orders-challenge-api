import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { API_BASE_URL } from "../api-config";
import { CreateOrderPayload, Order } from "../models/order";

@Injectable({providedIn: "root"})
export class OrderService {
  private readonly http = inject(HttpClient);

  create(payload: CreateOrderPayload): Observable<Order> {
    return this.http.post<Order>(`${API_BASE_URL}/orders`, payload);
  }
}

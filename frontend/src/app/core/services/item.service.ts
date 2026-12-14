import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { API_BASE_URL } from "../api-config";
import { CreateItemPayload, Item } from "../models/item";

@Injectable({providedIn: "root"})
export class ItemService {
  private readonly http = inject(HttpClient);

  create(payload: CreateItemPayload): Observable<Item> {
    return this.http.post<Item>(`${API_BASE_URL}/items`, payload);
  }

  list(): Observable<Item[]> {
    return this.http.get<Item[]>(`${API_BASE_URL}/items`);
  }
}

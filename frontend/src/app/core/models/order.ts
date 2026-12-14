export interface OrderItemInput {
  itemId: number;
  quantity: number;
}

export interface CreateOrderPayload {
  customerName: string;
  items: OrderItemInput[];
}

export interface OrderItemResponse {
  name: string;
  price: string;
  quantity: number;
}

export interface Order {
  id: number;
  createdAt: string;
  cancelledAt: string | null;
  customerName: string;
  items: OrderItemResponse[];
  subtotal: string;
  tax: string;
  total: string;
}



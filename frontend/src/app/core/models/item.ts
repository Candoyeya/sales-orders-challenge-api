export interface Item {
  id: number;
  name: string;
  price: string;
};

export interface CreateItemPayload {
  name: string;
  price: number;
}

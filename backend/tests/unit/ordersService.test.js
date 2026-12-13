const { describe, test, expect } = require("@jest/globals");

jest.mock("../../src/repositories/itemRepository");
jest.mock("../../src/repositories/orderRepository");

const itemRepository = require("../../src/repositories/itemRepository");
const orderRepository = require("../../src/repositories/orderRepository");
const {
  createOrder,
  cancelOrder,
} = require("../../src/services/ordersService");

describe("ordersService", () => {
  test("freezes the catalog price at order-creation time, unaffected by later catalog changes", async () => {
    itemRepository.findByID.mockResolvedValueOnce({ id: 1, price: 100 });
    orderRepository.create.mockResolvedValueOnce({ id: 1 });

    await createOrder({
      customerName: "Alex",
      items: [{ itemId: 1, quantity: 1 }],
    });

    itemRepository.findByID.mockResolvedValueOnce({ id: 1, price: 250 });
    orderRepository.create.mockResolvedValueOnce({ id: 2 });

    await createOrder({
      customerName: "Ana",
      items: [{ itemId: 1, quantity: 1 }],
    });

    expect(orderRepository.create.mock.calls[0][0].items[0].unitPrice).toBe(
      100,
    );
    expect(orderRepository.create.mock.calls[1][0].items[0].unitPrice).toBe(
      250,
    );
  });

  test("rejects cancelling an order that is already cancelled", async () => {
    orderRepository.findByID.mockResolvedValueOnce({
      id: 1,
      cancelledAt: new Date("2026-12-10"),
    });
    const result = await cancelOrder(1);

    expect(result.status).toBe("already_cancelled");
    expect(orderRepository.cancel).not.toHaveBeenCalled();
  });
});

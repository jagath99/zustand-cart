import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export const useProductStore = create(
  immer((set) => ({
    products: {
      p1: { id: "p1", name: "Socks", price: 5, quantity: 10 },
      p2: { id: "p2", name: "T-shirt", price: 20, quantity: 8 },
      p3: { id: "p3", name: "Cap", price: 12, quantity: 5 },
    },

    decreaseStock: (id, amount = 1) =>
      set((state) => {
        const product = state.products[id];
        if (!product || product.quantity < amount) return false;
        product.quantity -= amount;
        return true;
      }),

    increaseStock: (id, amount = 1) =>
      set((state) => {
        const product = state.products[id];
        if (!product) return;
        product.quantity += amount;
      }),
  }))
);

export const useProductQuantity = (id) =>
  useProductStore((state) => state.products[id]?.quantity || 0);

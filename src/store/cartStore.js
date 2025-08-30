import { create } from "zustand";

export const useCartStore = create((set) => ({
  products: [
    { id: "p1", name: "Socks", price: 5 , quantity: 10},
    { id: "p2", name: "T-shirt", price: 20 , quantity: 8 },
    { id: "p3", name: "Cap", price: 12 , quantity: 5 },
  ],
  cart: [],
  items: 0,
  total: 0,

  addToCart: (item) =>
    set((state) => {
      const exists = state.cart.find((i) => i.id === item.id);
      if (exists) {
        return {
          cart: state.cart.map((i) =>
            i.id === item.id ? { ...i, qty: i.qty + 1 } : i
          ),
          products:products.map((p) =>
            p.id === item.id ? { ...p, quantity: p.quantity - 1 } : p
          )
        };
      } else {
        state.items = state.items + 1;
        return { cart: [...state.cart, { ...item, qty: 1 }] };
      }
    }),

  increase: (itemId) =>
    set((state) => {
      return {
        cart: state.cart.map((i) =>
          i.id === itemId ? { ...i, qty: i.qty + 1 } : i
        ),
      };
    }),

  decrease: (itemId) =>
    set((state) => {
      return {
        cart: state.cart.map((i) =>
          i.id === itemId && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i
        ),
      };
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((i) => i.id !== id),
      items: state.items - 1,
    })),

  clearCart: () => set({ cart: [], items: 0, total: 0 }),
}));

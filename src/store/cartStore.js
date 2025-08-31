import { create } from "zustand";
export const useCartStore = create((set) => ({
  products: [
    { id: "p1", name: "Socks", price: 5, quantity: 10 },
    { id: "p2", name: "T-shirt", price: 20, quantity: 8 },
    { id: "p3", name: "Cap", price: 12, quantity: 5 },
  ],
  cart: [],
  items: 0,
  total: 0,
  addToCart: (item) =>
    set((state) => {
      const product = state.products.find((i)=> i.id === item.id);
      if (!product || product.quantity < 1) return;
      const exists = state.cart.find((i) => i.id === item.id);
      if (exists) {
        return {
          cart: state.cart.map((i) =>
            i.id === item.id ? { ...i, qty: i.qty + 1 } : i
          ),
          products: state.products.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity - 1 } : i
          ),
        };
      } else {
        state.items = state.items + 1;
        return {
          cart: [...state.cart, { ...item, qty: 1 }],
          products: state.products.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i
          ),
        };
      }
    }),
  increase: (itemId) =>
    set((state) => {
      const product = state.products.find((i)=> i.id === itemId);
      if (!product || product.quantity < 1) return;
      return {
        cart: state.cart.map((i) =>
          i.id === itemId ? { ...i, qty: i.qty + 1 } : i
        ),
        products: state.products.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity - 1 } : i
          ),
      };
    }),
  decrease: (itemId) =>
    set((state) => {
      return {
        cart: state.cart.map((i) =>
          i.id === itemId && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i
        ),
        products: state.products.map((i) =>
            i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
          ),
      };
    }),
  removeFromCart: (id) =>
    set((state) => {
      const item = state.cart.find((i) => i.id === id);
      return {
        cart: state.cart.filter((i) => i.id !== id),
        items: state.items - 1,
        products: state.products.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.qty } : i
        ),
      };
    }),
}));

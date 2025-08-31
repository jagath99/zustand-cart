import React, { useCallback } from "react";
import { useCartStore } from "../store/cartStore";
import { ItemCard, Cart } from "@state_task/shared";

export default function CartPage() {
  const cart = useCartStore((state)=>state.cart);
  const increase = useCartStore((state)=> state.increase);
  const decrease = useCartStore((state)=> state.decrease);
  const remove = useCartStore((state)=> state.removeFromCart);
  
  return (
    <div>
      <h1>Cart Page</h1>
      <Cart items={cart} onAdd={increase} onSub={decrease} onRemove={remove} />
    </div>
  );
}

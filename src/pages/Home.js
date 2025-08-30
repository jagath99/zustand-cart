import React from 'react'
import { ItemCard } from '@state_task/shared'
import { useCartStore } from "../store/cartStore";

export default function Home() {
  const products = useCartStore((state) => state.products);
  const addToCart = useCartStore((state) => state.addToCart);
  return (
    <div>
        <h1>Home Page</h1>
        {products?.map(p => <ItemCard key={p?.id} item={p} onAdd={addToCart} />)}
    </div>
  )
}

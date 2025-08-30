import React, { use } from 'react'
import { Cart , Button} from '@state_task/shared'
import { useCartStore } from "../store/cartStore"

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const totalPrice = useCartStore((state)=>state.total)
  const clearCart = useCartStore((state) => state.clearCart);
  const increase = useCartStore((state)=>state.increase);
  const decrease = useCartStore((state)=>state.decrease);
  
  return (
    <div><h1>CartPage</h1>
    <Cart items={cart} onAdd={increase} onSub={decrease} onRemove={removeFromCart} />
    <div style={{ marginTop: 8, fontWeight: 700 }}>
      Total: ${totalPrice.toFixed(2)}
    </div>
    <Button onClick={clearCart}>Clear Cart</Button>
    </div>
  )
}


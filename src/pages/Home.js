import React, { useCallback } from "react";
import { useCartStore } from "../store/cartStore";
import { ItemCard } from "@state_task/shared";

export default function Home() {
  const products = useCartStore((state)=>state.products);
  const addToCart= useCartStore((state)=>state.addToCart)
  return (
    <div>
       <h1>Home Page</h1>
    <div style ={{display:"flex", flexdirection:"raw" }}>
     
      {products?.map(p=>
      <div style ={{display:"flex"}} >
        <ItemCard key={p?.id} item={p} onAdd={addToCart}/> 
        <div style = {{justifyContent:"end"}}> {p.quantity} in stock</div>
      </div>
      )}
    </div>
    </div>
  );
}
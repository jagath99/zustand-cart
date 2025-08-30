import React, { useState } from "react";
import { Header, ItemCard, Cart, Footer } from "@state_task/shared";
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import { BrowserRouter ,Link,Route, Routes} from 'react-router-dom';
import { useCartStore } from "./store/cartStore";

function App() {

  const items = useCartStore((state)=>state.items)
  return (
    <div>
    <BrowserRouter>
    <Header>
      <div style={{ display: 'flex', gap: 20 , justifyContent:"end"}}>
      <div>
        <Link to="cart" style={{ textDecoration: 'none', color: 'inherit' }}>Go TO Cart({items})</Link>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit', marginLeft: '10px' }}>Home</Link>
      </div>
      </div>
    </Header>
        <Routes>
          <Route path="/" element={<Home />} /><Route/>
          <Route path="/cart" element={<CartPage/>} /><Route/>
        </Routes>
    <Footer/>
  </BrowserRouter>
  </div>
  );
}

export default App;

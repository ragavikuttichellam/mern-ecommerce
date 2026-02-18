import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Admin from "./pages/Admin";
import ProductDetails from "./pages/ProductDetails";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems(prev => {
      const exist = prev.find(p => p._id === product._id);
      if (exist) {
        return prev.map(p =>
          p._id === product._id
            ? { ...p, quantity: p.quantity + product.quantity }
            : p
        );
      }
      return [...prev, product];
    });
  };

  const removeItem = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };
  
  return (
    <Router>
      <Navbar cartCount={cartItems.length}/>
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart}/>}/>
        <Route path="/shop" element={<Shop addToCart={addToCart}/>}/>
        <Route path="/cart" element={<Cart cartItems={cartItems} removeItem={removeItem} proceedToCheckout={()=>window.location.href='/checkout'}/>}/>
        <Route path="/checkout" element={<Checkout cartItems={cartItems}/>}/>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
      </Routes>
    </Router>
  );
}

export default App;

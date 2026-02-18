import React from "react";
import "../styles/cart.css";
import { useNavigate } from "react-router-dom";






const Cart = ({ cartItems, removeItem, proceedToCheckout }) => {
 const navigate = useNavigate();
 
 const total = cartItems.reduce(
  (sum, item) =>
    sum + Number(item.price || 0) * Number(item.quantity || 1),
  0
);

  return (
    <div className="cart">
      <h2>Your Cart 🛒</h2>
      {cartItems.map((item, idx) => (
        <div key={idx} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div>
            <h3>{item.name}</h3>
            <p>Size: {item.size} x {item.quantity}</p>
            <p>₹{item.price * item.quantity}</p>
          </div>
          <button onClick={() => removeItem(idx)}>Remove</button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
     <button onClick={() => navigate("/checkout")}>
  Proceed to Checkout
</button>

    </div>
  );
};

export default Cart;

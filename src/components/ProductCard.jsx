import React, { useState } from "react";
import "../styles/productCard.css";
import { Link } from "react-router-dom";

const ProductCard = ({ product, addToCart }) => {
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(product.sizes[0]);

 
 return (
    <div className="product-card">
      <div className="img-box">
        <img src={product.image} alt={product.name} />
      </div>

      <h3 className="product-title">{product.name}</h3>

      <p className="product-price">₹{product.price}</p>

      <select value={qty} onChange={(e) => setQty(e.target.value)}>
        {[1,2,3,4,5].map(n => <option key={n}>{n}</option>)}
      </select>

      <button 
        className="cart-btn"
        onClick={() => addToCart({...product, quantity:Number (qty) })}
      >
        Add to Cart
      </button>

      <button className="buy-btn"onClick={() => addToCart({...product, quantity:Number (qty) })}
      >Buy Now</button>
    </div>
  );
};

export default ProductCard;


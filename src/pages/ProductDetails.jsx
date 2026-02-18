import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles/productDetails.css";

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <h2 style={{textAlign:"center"}}>Loading...</h2>;

  return (
    <div className="details-container">

      {/* Image */}
      <div className="image-box">
        <img src={product.image} alt={product.name} />
      </div>

      {/* Info */}
      <div className="info-box">

        <h2>{product.name}</h2>
        <p className="price">₹{product.price}</p>

        <div className="rating">⭐⭐⭐⭐☆ (4.3)</div>

        <p className="desc">{product.description || "Premium quality product."}</p>

        <select value={qty} onChange={e => setQty(e.target.value)}>
          {[1,2,3,4,5].map(n => <option key={n}>{n}</option>)}
        </select>

        <button 
          className="cart-btn"
          onClick={() => addToCart({...product, quantity: qty})}
        >
          Add to Cart
        </button>

        <button className="buy-btn">Buy Now</button>

      </div>

    </div>
  );
};

export default ProductDetails;

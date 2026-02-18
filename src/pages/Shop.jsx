
import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import "../styles/shop.css";

const Shop = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState(10000);
  const [page, setPage] = useState(1);

  const itemsPerPage = 8;

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  /* Filter Logic */
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "all" || p.category === category) &&
    p.price <= price
  );

  /* Pagination */
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const displayProducts = filtered.slice(start, start + itemsPerPage);

  return (
    <div className="shop-container">

      <h2 className="shop-title">Our Products</h2>

      {/* Filters */}
      <div className="filter-bar">

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select onChange={e => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="kids">Kids</option>
        </select>

        <div className="price-filter">
          <label>Max Price: ₹{price}</label>
         <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={price}
            onChange={e => setPrice(e.target.value)}
          />
        </div>

      </div>

      {/* Products */}
      <div className="shop-grid">
        {displayProducts.length === 0 ? (
          <p className="no-data">No Products Found</p>
        ) : (
          displayProducts.map(p => (
            <ProductCard key={p._id} product={p} addToCart={addToCart} />
          ))
        )}
      </div>

      {/* Pagination */}
      <div className="pagination">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={page === i + 1 ? "active" : ""}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>

    </div>
  );
};

export default Shop;

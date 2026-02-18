import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/admin.css"

const Admin = () => {
  const [products,setProducts] = useState([]);
  const [form,setForm] = useState({name:'',category:'',price:0,sizes:[],colors:[],stock:0,image:''});

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  const handleCreate = async () => {
    await axios.post("http://localhost:5000/api/products", form);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    fetchProducts();
  };

  useEffect(()=>{ fetchProducts(); },[]);

  return (
    <div>
      <h2>Admin Panel</h2>
      <div>
        <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
        <input placeholder="Price" type="number" onChange={e=>setForm({...form,price:e.target.value})}/>
        <input placeholder="Category" onChange={e=>setForm({...form,category:e.target.value})}/>
        <input placeholder="Stock" type="number" onChange={e=>setForm({...form,stock:e.target.value})}/>
        <input placeholder="Image URL" onChange={e=>setForm({...form,image:e.target.value})}/>
        <button onClick={handleCreate}>Add Product</button>
      </div>
      <h3>Product List</h3>
      {products.map(p=>(
        <div key={p._id}>
          {p.name} - ₹{p.price}
          <button onClick={()=>handleDelete(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Admin;

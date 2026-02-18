import React from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = ({cartCount}) => (
  <nav className="navbar">
    <Link to="/" className="logo">Zyvora</Link>
     
    <ul className="nav-links">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/shop">Shop</Link></li>
      <li><Link to="/cart">Cart({cartCount})</Link></li>
      <li><Link to="/admin">Admin</Link></li>
    </ul>
   
  </nav>
);

export default Navbar;

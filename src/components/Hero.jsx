import React from "react";
import "../styles/hero.css";

const Hero = () => (
  <div className="hero">
    <div className="hero-text">
      <h1>New Arrivals</h1>
      <p>Trendy T-shirts for men, women & kids</p>
      <h2>Exclusive Online Collection</h2>
      <button>Shop Now</button>
    </div>
    <div className="hero-image">
      <img src="https://static.vecteezy.com/system/resources/thumbnails/050/817/702/small_2x/happy-smiling-business-woman-in-suit-with-hand-pointing-at-empty-space-standing-front-view-isolate-on-transparent-background-png.png" alt="Hero Banner" />
    </div>
  </div>
);

export default Hero;

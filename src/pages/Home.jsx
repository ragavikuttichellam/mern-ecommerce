import React from "react";
import Hero from "../components/Hero";
import Shop from "./Shop";

const Home = ({addToCart}) => (
  <>
    <Hero/>
    <Shop addToCart={addToCart}/>
  </>
);

export default Home;

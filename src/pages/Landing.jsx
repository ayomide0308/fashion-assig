import {useState} from "react";
import Header from "../component/header";
import Hero from "../component/hero";
import BrandCards from "../component/BrandCards";
import CategorySection from "../component/CategorySection";

function Landing() {
  return (
    <div>
      <Header  />
      <Hero />
      <BrandCards />
      <CategorySection />
    </div>
  )
}

export default Landing

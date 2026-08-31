import React from 'react'
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";
import hero4 from "../assets/hero4.jpg";
import hero5 from "../assets/hero5.jpg";

     function BrandCards() {
     return (
     
 <div>

    <div className="px-8 pt-12 pb-6 text-center">
    <h2 className="text-3xl font-semibold">
    Must-Have Brands Only on FASHIONGO
    </h2>

   <p className="mt-2 text-gray-600">
    Build your store with unique items and stay ahead of the competition.
    </p>
    </div>

      <section className="grid grid-cols-2 gap-4 px-8 py-10 md:grid-cols-4">
    <div className="bg-white shadow-sm">
    <img
      src={hero2}
      alt="Fashion brand"
      className="h-[320px] w-full object-cover"
    />
    <div className="p-4 text-center">
      <h3 className="text-lg font-semibold">Fashion Brand</h3>
    </div>
     </div>

   <div className="bg-white shadow-sm">
    <img
      src={hero3}
      alt="Fashion brand"
      className="h-[320px] w-full object-cover"
    />
    <div className="p-4 text-center">
      <h3 className="text-lg font-semibold">Style House</h3>
    </div>
    </div>

     <div className="bg-white shadow-sm">
    <img
      src={hero4}
      alt="Fashion brand"
      className="h-[320px] w-full object-cover"
    />
    <div className="p-4 text-center">
      <h3 className="text-lg font-semibold">Urban Collection</h3>
    </div>
    </div>

    <div className="bg-white shadow-sm">
    <img
      src={hero5}
      alt="Fashion brand"
      className="h-[320px] w-full object-cover"
    />
    <div className="p-4 text-center">
      <h3 className="text-lg font-semibold">New Fashion</h3>
    </div>
     </div>
      </section>
 </div>
  )
 }

export default BrandCards

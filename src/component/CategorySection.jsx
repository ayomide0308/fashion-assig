import React from "react";

import apparel1 from "../assets/apparel1.jpg";
import apparel2 from "../assets/apparel2.jpg";
import apparel3 from "../assets/apparel3.jpg";
import apparel4 from "../assets/apparel4.jpg";
import apparel5 from "../assets/apparel5.jpg";
import apparel6 from "../assets/apparel6.jpg";
import apparel7 from "../assets/apparel7.jpg";

import acc1 from "../assets/acc1.jpg";
import acc2 from "../assets/acc2.jpg";
import acc3 from "../assets/acc3.jpg";
import acc4 from "../assets/acc4.jpg";
import acc5 from "../assets/acc5.jpg";
import acc6 from "../assets/acc6.jpg";
import acc7 from "../assets/acc7.jpg";

import jry1 from "../assets/jry1.jpg";
import jry2 from "../assets/jry2.jpg";
import jry3 from "../assets/jry3.jpg";
import jry4 from "../assets/jry4.jpg";
import jry5 from "../assets/jry5.jpg";
import jry6 from "../assets/jry6.jpg";
import jry7 from "../assets/jry7.jpg";

function CategorySection() {
  return (
    <>
      <section id="womens-apparel" className="flex min-h-screen flex-col justify-center px-8 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold">Women's Apparel</h2>
          <p className="mt-2 text-gray-500">
            Discover the latest styles for your store
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 lg:grid-cols-7">
          <img src={apparel1} alt="Women's Apparel" className="h-[260px] w-full object-cover" />
          <img src={apparel2} alt="Women's Apparel" className="h-[260px] w-full object-cover" />
          <img src={apparel3} alt="Women's Apparel" className="h-[260px] w-full object-cover" />
          <img src={apparel4} alt="Women's Apparel" className="h-[260px] w-full object-cover" />
          <img src={apparel5} alt="Women's Apparel" className="h-[260px] w-full object-cover" />
          <img src={apparel6} alt="Women's Apparel" className="h-[260px] w-full object-cover" />
          <img src={apparel7} alt="Women's Apparel" className="h-[260px] w-full object-cover" />
        </div>
      </section>

      <section id="accessories" className="flex min-h-screen flex-col justify-center px-8 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold">Accessories</h2>
          <p className="mt-2 text-gray-500">
            Complete your store with stylish accessories
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 lg:grid-cols-7">
          <img src={acc1} alt="Accessories" className="h-[260px] w-full object-cover" />
          <img src={acc2} alt="Accessories" className="h-[260px] w-full object-cover" />
          <img src={acc3} alt="Accessories" className="h-[260px] w-full object-cover" />
          <img src={acc4} alt="Accessories" className="h-[260px] w-full object-cover" />
          <img src={acc5} alt="Accessories" className="h-[260px] w-full object-cover" />
          <img src={acc6} alt="Accessories" className="h-[260px] w-full object-cover" />
          <img src={acc7} alt="Accessories" className="h-[260px] w-full object-cover" />
        </div>
      </section>

      <section id="jewelry" className="flex min-h-screen flex-col justify-center px-8 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold">Jewelry</h2>
          <p className="mt-2 text-gray-500">
            Discover beautiful pieces your customers will love
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 lg:grid-cols-7">
          <img src={jry1} alt="Jewelry" className="h-[260px] w-full object-cover" />
          <img src={jry2} alt="Jewelry" className="h-[260px] w-full object-cover" />
          <img src={jry3} alt="Jewelry" className="h-[260px] w-full object-cover" />
          <img src={jry4} alt="Jewelry" className="h-[260px] w-full object-cover" />
          <img src={jry5} alt="Jewelry" className="h-[260px] w-full object-cover" />
          <img src={jry6} alt="Jewelry" className="h-[260px] w-full object-cover" />
          <img src={jry7} alt="Jewelry" className="h-[260px] w-full object-cover" />
        </div>
      </section>
    </>
  );
}

export default CategorySection;
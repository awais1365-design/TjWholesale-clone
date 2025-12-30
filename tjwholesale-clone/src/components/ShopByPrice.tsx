// app/components/ShopByPrice.tsx
"use client";

import React from "react";
import Image from "next/image";

const priceCategories = [
  { price: 199, text: "RS. 199 & BELOW" },
  { price: 299, text: "RS. 299 & BELOW" },
  { price: 399, text: "RS. 399 & BELOW" },
  { price: 499, text: "RS. 499 & BELOW" },
  { price: 999, text: "RS. 999 & BELOW" },
];

const ShopByPrice = () => {
  return (
    <section className="py-10 bg-white">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold">Shop by Price</h2>
        <p className="text-gray-600 mt-2">
          Browse collections by price to fit your budget.{" "}
          <a href="#" className="text-blue-600 underline">
            Read more
          </a>
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-8">
        {priceCategories.map((category, idx) => (
          <div key={idx} className="flex flex-col items-center">
            {/* Price Bubble */}
            <div className="relative">
              <div className="bg-red-500 text-white font-bold text-xl w-32 h-32 rounded-full flex items-center justify-center relative z-10 shadow-lg">
                {category.text.split(" &")[0]}
                <br />& BELOW
              </div>
              <div className="absolute -top-2 -right-2 w-32 h-32 rounded-full bg-yellow-400 z-0"></div>
            </div>

            {/* Button */}
            <button className="mt-4 bg-black text-white px-6 py-2 text-sm hover:bg-gray-800 transition-all">
              SHOP NOW
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopByPrice;

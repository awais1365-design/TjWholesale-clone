"use client";

import React from "react";
import ProductCard from "@/components/ProductCard";

interface Product {
  code: string;
  name: string;
  originalPrice: number;
  discountedPrice: number;
  images: string[];
}

const products: Product[] = [
  {
    code: "PETH00308",
    name: "MZM Squ...",
    originalPrice: 598,
    discountedPrice: 299,
    images: ["/image/p1.jpg"],
  },
  {
    code: "PCKH00267",
    name: "MZM Mar...",
    originalPrice: 2498,
    discountedPrice: 1249,
    images: ["/image/p2.jpg"],
  },
  {
    code: "PCKH00266",
    name: "MZM Flo...",
    originalPrice: 1898,
    discountedPrice: 949,
    images: ["/image/p3.jpg"],
  },
  {
    code: "PCKH00268",
    name: "MZM Squ...",
    originalPrice: 2498,
    discountedPrice: 1249,
    images: ["/image/p4.jpg"],
  },
  {
    code: "CETH01059",
    name: "ZHL Flo...",
    originalPrice: 538,
    discountedPrice: 269,
    images: ["/image/p5.jpg"],
  },
  {
    code: "CETH01060",
    name: "ZHL Rou...",
    originalPrice: 598,
    discountedPrice: 299,
    images: ["/image/p6.jpg"],
  },
  {
    code: "CETH01058",
    name: "ZHL Squ...",
    originalPrice: 898,
    discountedPrice: 449,
    images: ["/image/p7.jpg"],
  },
  {
    code: "CEDH00671",
    name: "ZHL Flo...",
    originalPrice: 598,
    discountedPrice: 299,
    images: ["/image/p8.jpg"],
  },
];

const NewProductsSection: React.FC = () => {
  return (
    <section className="py-10 px-6 bg-[#f5f5f5]">
      <h2 className="text-3xl font-bold text-center mb-10 text-black">
        New Products
      </h2>

      {/* Products Flex Container */}
      <div className="flex flex-wrap justify-center space-y-10 px-75">
        {products.map((product) => (
          <div
            key={product.code}
            className="shrink-0 w-full sm:w-[45%] md:w-[22%]"
          >
            <ProductCard
              images={product.images}
              title={product.name}
              originalPrice={product.originalPrice}
              salePrice={product.discountedPrice}
              discount="-50%"
              saleLabel="11.11 SALE"
            />
          </div>
        ))}
      </div>

      {/* View More Button */}
      <div className="flex justify-center ">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          View All
        </button>
      </div>
    </section>
  );
};

export default NewProductsSection;

"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart, ShoppingCart, Search } from "lucide-react";

interface ProductCardProps {
  images: string[]; // Accept multiple images for hover effect
  title: string;
  originalPrice: number;
  salePrice: number;
  discount: string;
  saleLabel?: string;
}

export default function ProductCard({
  images,
  title,
  originalPrice,
  salePrice,
  discount,
  saleLabel = "SALE",
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="w-[260px]  rounded-md overflow-hidden relative group hover:shadow-md transition"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* IMAGE SECTION */}
      <div className="relative">
        <Image
          src={hovered && images[1] ? images[1] : images[0]}
          alt={title}
          width={360}
          height={360}
          className="object-cover"
        />

        {/* DISCOUNT BADGE */}
        {discount && (
          <span className="absolute top-2 left-2 bg-pink-600 text-white text-xs px-2 py-1 rounded">
            {discount}
          </span>
        )}

        {/* DIAGONAL SALE RIBBON */}
        {saleLabel && (
          <div className="absolute top-0 right-0 overflow-hidden w-20 h-20">
            <span className="absolute top-[14px] right-[-36px] rotate-45 bg-red-600 text-white text-xs font-semibold px-10 py-1">
              {saleLabel}
            </span>
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-3 text-center">
        {/* COLOR DOTS */}
        <div className="flex justify-center gap-2 mb-2">
          <span className="w-3 h-3 bg-[#c48a6a] rounded-full"></span>
          <span className="w-3 h-3 bg-[#3a2f2f] rounded-full"></span>
          <span className="w-3 h-3 bg-[#f3c9b6] rounded-full"></span>
        </div>

        {/* TITLE */}
        <h3 className="text-sm font-medium truncate">{title}</h3>

        {/* PRICE */}
        <div className="flex justify-center gap-2 mt-1 text-sm">
          <span className="line-through text-gray-400">
            Rs.{originalPrice.toLocaleString()}
          </span>
          <span className="text-red-600 font-semibold">
            Rs.{salePrice.toLocaleString()}
          </span>
        </div>

        {/* HOVER ICONS BELOW PRICE */}
        <div
          className={`flex justify-center gap-2 mt-2 opacity-0 transition-opacity duration-300 ${
            hovered ? "opacity-100" : ""
          }`}
        >
          <button className="p-2 bg-white rounded-full hover:bg-red-100">
            <Heart className="w-5 h-5 text-red-600" />
          </button>
          <button className="p-2 bg-white rounded-full hover:bg-green-100">
            <ShoppingCart className="w-5 h-5 text-green-600" />
          </button>
          <button className="p-2 bg-white rounded-full hover:bg-blue-100">
            <Search className="w-5 h-5 text-blue-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

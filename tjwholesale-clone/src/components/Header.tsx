"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, Heart, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

const Header = () => {
  // QUICK LINKS ARRAY
  const quickLinks = [
    { href: "/shop?sort=low", label: "Lowest prices online" },
    { href: "/shop?price=299", label: "Browse items Rs.299/- & below" },
    { href: "/shop?price=499", label: "Browse items Rs.499/- & below" },
    { href: "/shop?price=999", label: "Browse items Rs.999/- & below" },
  ];

  const [index, setIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 9000);

    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    if (index === quickLinks.length) {
      // After last fake slide → reset silently
      setTimeout(() => {
        setEnableTransition(false);
        setIndex(0);
      }, 700); // must match transition duration
    }

    if (!enableTransition) {
      // Re-enable animation on next tick
      requestAnimationFrame(() => {
        setEnableTransition(true);
      });
    }
  }, [index, enableTransition, quickLinks.length]);

  return (
    <header className="w-full bg-white text-black">
      {/* TOP BAR */}
      <div className="bg-[#0b2a7a] h-8 flex items-center px-6">
        <div className="flex gap-4 text-green-400 text-sm">
          <Link href="#">f</Link>
          <Link href="#">📷</Link>
          <Link href="#">▶</Link>
          <Link href="#">💬</Link>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="relative ">
        {/* RIGHT ICONS */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-5">
          <Search size={20} className="cursor-pointer" />
          <Heart size={20} className="cursor-pointer" />
          <div className="relative">
            <ShoppingCart size={20} className="cursor-pointer" />
            <span className="absolute -top-2 -right-2  text-xs w-4 h-4 flex items-center justify-center rounded-full">
              0
            </span>
          </div>
        </div>

        {/* LOGO */}
        <div className="flex justify-center py-6">
          <Image
            src="/logo.png"
            alt="TJ Wholesale"
            width={160}
            height={60}
            priority
          />
        </div>
      </div>

      {/* NAVIGATION */}
      <nav>
        <ul className="flex justify-center flex-wrap gap-8 py-4 text-sm uppercase font-medium">
          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Featured
            </Link>
          </li>

          <li className="text-red-500 font-semibold cursor-pointer">🔥 Sale</li>

          <li className="hover:text-red-500 transition-colors cursor-pointer">
            New Arrivals
          </li>

          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Best Sellers
            </Link>
          </li>

          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Rings
            </Link>
          </li>

          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Earrings
            </Link>
          </li>

          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Bangles & Bracelets
            </Link>
          </li>

          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Pendants & Lockets
            </Link>
          </li>

          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Jewelry Sets
            </Link>
          </li>

          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Mala & Mala Sets
            </Link>
          </li>

          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Other Jewelry
            </Link>
          </li>

          <li>
            <Link href="#" className="hover:text-red-500 transition-colors">
              Bags, Watches, Hair Accessories
            </Link>
          </li>
        </ul>
      </nav>

      {/* BROWSE BY PRICE */}
      <div className="text-center py-8 text-sm">
        <div className="relative inline-block group">
          <button
            type="button"
            className="uppercase tracking-wide text-gray-700 font-medium hover:text-red-500 transition"
          >
            Browse by price
          </button>

          <div
            className="absolute left-1/2 -translate-x-1/2 mt-3 w-56 bg-white border shadow-lg
            opacity-0 invisible group-hover:opacity-100 group-hover:visible
            transition-all duration-200 z-50"
          >
            <div className="absolute -top-3 left-0 w-full h-3" />
            <ul className="text-left text-gray-700 divide-y">
              <PriceLink price={100} />
              <PriceLink price={200} />
              <PriceLink price={300} />
              <PriceLink price={400} />
              <PriceLink price={500} />
              <PriceLink price={999} />
            </ul>
          </div>
        </div>

        {/* QUICK LINKS – 3 VISIBLE, FIXED POSITION */}
        <div className="mt-4  overflow-hidden mx-auto ">
          {/* VIEWPORT */}
          <div className="w-full">
            {/* SLIDER */}
            <div
              className={`flex ${
                enableTransition
                  ? "transition-transform duration-700 ease-in-out"
                  : ""
              }`}
              style={{
                transform: `translateX(-${index * (100 / 3)}%)`,
              }}
            >
              {[...quickLinks, ...quickLinks].map((link, i) => (
                <div
                  key={i}
                  className="w-1/3 shrink-0 text-center text-red-500 px-4"
                >
                  <Link href={link.href}>{link.label}</Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const PriceLink = ({ price }: { price: number }) => (
  <li>
    <Link
      href={`/shop?price=${price}`}
      className="block px-4 py-2 hover:bg-gray-100"
    >
      Rs. {price}/- & below
    </Link>
  </li>
);

export default Header;

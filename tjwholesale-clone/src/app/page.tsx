"use client";

import { useState } from "react";
import HomeBanner from "@/components/HomeBanner";
import NewProductsSection from "@/components/NewProductsSection";
import Testimonials from "@/components/Testimonials";
import ShopByPrice from "@/components/ShopByPrice";

export default function HomePage() {
  const [expanded, setExpanded] = useState(false);

  return (
    <main className="w-full text-black bg-white">
      {/* 🔥 SALE BANNER – appears below Header */}

      {/* PAGE CONTENT */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold mb-8">Welcome to TJ</h1>

        <div className="text-gray-700 leading-7 text-sm md:text-base">
          {!expanded && (
            <p>
              Explore the world of choice. Find the perfect ....{" "}
              <span
                onClick={() => setExpanded(true)}
                className="text-blue-600 underline cursor-pointer font-medium"
              >
                Read more
              </span>
            </p>
          )}

          {expanded && (
            <>
              <p className="mb-6">
                Explore the world of choice. Find the perfect piece for your
                style and occasion; be it casual, party, or wedding. Our
                timeless Jewellery Design are only for you. As a leading
                wholesale jewelry brand, TJ Wholesale offers a wide variety of
                products including{" "}
                <strong>earrings, necklace, bracelet, rings</strong>, and many
                more. We specialize in high-quality{" "}
                <strong>jewellery for women</strong>.
              </p>

              <p className="mb-2">
                We stay up-to-date with the latest trends in the industry...{" "}
                <span
                  onClick={() => setExpanded(false)}
                  className="text-blue-600 underline cursor-pointer font-medium"
                >
                  Read less
                </span>
              </p>
            </>
          )}
        </div>
      </section>
      <HomeBanner />
      <NewProductsSection />
      <Testimonials />
      <ShopByPrice />
    </main>
  );
}

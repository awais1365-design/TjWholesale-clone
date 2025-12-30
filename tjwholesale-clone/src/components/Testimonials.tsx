"use client";

import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

interface Review {
  id: number;
  name: string;
  title: string;
  rating: number;
  comment: string;
  image: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Sehrish Imran",
    title: "Satisfied customer",
    rating: 5,
    comment: "Exactly as shown in pic.. beautiful ear rings..",
    image: "/image/p1.jpg",
  },
  {
    id: 2,
    name: "Shandar Khan",
    title: "Best experience",
    rating: 5,
    comment:
      "It's my honest review. In my first order from TJ wholesale jewelry I bought a square green ring and golden earrings and honestly they are awesome just...",
    image: "/image/p2.jpg",
  },
  {
    id: 3,
    name: "Sadia Adeel",
    title: "Best products",
    rating: 5,
    comment: "Very very reasonable and beautiful products love these 💕",
    image: "/image/p3.jpg",
  },
  {
    id: 4,
    name: "Ayesha Noor",
    title: "Loved it",
    rating: 5,
    comment: "Quality exceeded expectations. Will shop again!",
    image: "/image/p4.jpg",
  },
  {
    id: 5,
    name: "Ali Raza",
    title: "Highly recommended",
    rating: 5,
    comment: "Fast delivery and beautiful packaging.",
    image: "/image/p5.jpg",
  },
  {
    id: 6,
    name: "Hina Shah",
    title: "Amazing",
    rating: 5,
    comment: "Elegant designs and affordable prices.",
    image: "/image/p6.jpg",
  },
  {
    id: 7,
    name: "Maria Khan",
    title: "Beautiful jewelry",
    rating: 5,
    comment: "Loved the finishing and shine. Exactly what I was looking for.",
    image: "/image/p7.jpg",
  },
  {
    id: 8,
    name: "Usman Ali",
    title: "Great quality",
    rating: 5,
    comment: "Jewelry quality is excellent and looks premium. Worth the price.",
    image: "/image/p8.jpg",
  },
  {
    id: 9,
    name: "Iqra Ahmed",
    title: "So pretty",
    rating: 5,
    comment: "The designs are very elegant. Got many compliments ❤️",
    image: "/image/p7.jpg",
  },
  {
    id: 10,
    name: "Hamza Tariq",
    title: "Satisfied",
    rating: 5,
    comment: "Bought this as a gift and it was perfect. Highly satisfied.",
    image: "/image/p6.jpg",
  },
  {
    id: 11,
    name: "Nimra Sheikh",
    title: "Loved the experience",
    rating: 5,
    comment: "Smooth ordering process and fast delivery. Loved it!",
    image: "/image/p5.jpg",
  },
  {
    id: 12,
    name: "Bilal Hussain",
    title: "Excellent service",
    rating: 5,
    comment: "Great customer support and beautiful jewelry pieces.",
    image: "/image/p4.jpg",
  },
];

const VISIBLE = 3;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false); // pause only on image/arrow hover

  // Auto slide every 5 sec
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Infinite loop logic
  useEffect(() => {
    if (index === reviews.length) {
      setTimeout(() => {
        setEnableTransition(false);
        setIndex(0);
      }, 700);
    }

    if (!enableTransition) {
      requestAnimationFrame(() => setEnableTransition(true));
    }
  }, [index, enableTransition]);

  // Manual arrows
  const handleNext = () => setIndex((prev) => prev + 1);
  const handlePrev = () =>
    setIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-semibold text-gray-800">
          Let customers speak for us
        </h2>

        <div className="mt-3 flex flex-col items-center justify-center">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-black text-black" />
            ))}
          </div>
          <span className="mt-1 text-sm text-gray-500">from 32660 reviews</span>
        </div>

        {/* Slider */}
        <div className="mt-14 overflow-hidden">
          <div
            className={`flex ${
              enableTransition
                ? "transition-transform duration-700 ease-in-out"
                : ""
            }`}
            style={{ transform: `translateX(-${index * (100 / VISIBLE)}%)` }}
          >
            {[...reviews, ...reviews].map((review, i) => (
              <div
                key={i}
                className="w-1/3 shrink-0 px-6 text-center rounded-md"
              >
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-2">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-black text-black" />
                  ))}
                </div>

                <h4 className="font-semibold text-gray-800">{review.title}</h4>

                <p className="mt-2 text-sm text-gray-500 leading-relaxed line-clamp-3 min-h-[4.5rem]">
                  {review.comment}
                </p>

                {/* User image with hover scale and pause */}
                <div className="mt-6 flex flex-col items-center">
                  <p className="text-xs text-gray-400 mb-2">{review.name}</p>
                  <div
                    className="overflow-hidden rounded-md"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    <Image
                      src={review.image}
                      alt={review.name}
                      width={48}
                      height={48}
                      className="object-cover rounded-md transform transition-transform duration-300 hover:scale-110 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Arrows */}
        <div className="mt-12 flex justify-center gap-8 text-gray-400">
          <button
            onClick={handlePrev}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="hover:text-black transition cursor-pointer"
            aria-label="Previous reviews"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="hover:text-black transition cursor-pointer"
            aria-label="Next reviews"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}

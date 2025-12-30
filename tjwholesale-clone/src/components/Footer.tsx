"use client";

import React from "react";
import Slider from "react-slick";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Footer = () => {
  const priceLinks = [
    {
      href: "/collections/rs-300-below",
      label: "Browse items Rs.299/- & below",
    },
    {
      href: "/collections/rs-500-below",
      label: "Browse items Rs.499/- & below",
    },
    {
      href: "/collections/set-below-999",
      label: "Browse items Rs.999/- & below",
    },
    { href: "", label: "Lowest prices online" },
  ];

  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 2000,
    cssEase: "linear",
    slidesToShow: 3,
    slidesToScroll: 1,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 1 } },
      { breakpoint: 776, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <footer className="bg-gray-50 text-gray-800 pt-10">
      {/* PRICE LINKS CAROUSEL */}
      {/* <div className="max-w-6xl mx-auto px-4 mb-10">
        <Slider {...sliderSettings}>
          {priceLinks.map((link, index) => (
            <div key={index} className="px-4">
              <Link href={link.href} className="block text-center text-red-500 text-sm">
                <u>{link.label}</u>
              </Link>
            </div>
          ))}
        </Slider>
      </div> */}

      {/* MAIN FOOTER */}
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 py-10">
        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-bold mb-2">TJ Wholesale</h2>
          <p className="mb-1">
            <strong>Phone:</strong> +923251111421
          </p>
          <p className="mb-3">
            <strong>Email:</strong> sales@tjwholesale.pk
          </p>
          <h3 className="font-semibold mb-2">Stay Connected</h3>
          <div className="flex space-x-3 text-lg">
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaYoutube />
            </a>
            <a href="#">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* About */}
        <div>
          <h3 className="font-semibold mb-2">About TJ Wholesale</h3>
          <ul className="space-y-1">
            <li>
              <a href="#">About us</a>
            </li>
            <li>
              <a href="#">Contact us</a>
            </li>
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className="font-semibold mb-2">INFORMATION</h3>
          <ul className="space-y-1">
            <li>
              <a href="#">Frequently Asked Questions (FAQs)</a>
            </li>
            <li>
              <a href="#">Payment Detail</a>
            </li>
            <li>
              <a href="#">Shipping Detail</a>
            </li>
            <li>
              <a href="#">Terms of Service</a>
            </li>
            <li>
              <a href="#">Refund Policy</a>
            </li>
            <li>
              <a href="#">Rings & Bangles Size Guide</a>
            </li>
          </ul>
        </div>

        {/* Promote & Blog */}
        <div>
          <h3 className="font-semibold mb-2">Promote & Earn</h3>
          <ul className="space-y-1 mb-4">
            <li>
              <a href="#">Join us as Promoter</a>
            </li>
            <li>
              <a href="#">Promoter Program: Learn more</a>
            </li>
          </ul>
          <h3 className="font-semibold mb-2">Blog</h3>
          <ul className="space-y-1">
            <li>
              <a href="#">Blog</a>
            </li>
          </ul>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="border-t py-4 text-center text-sm text-gray-500">
        © 2025 TJ Wholesale. A brand of ADR Enterprise. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;

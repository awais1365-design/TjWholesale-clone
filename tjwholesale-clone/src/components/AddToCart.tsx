"use client";

import { useCart } from "@/context/CartContext";
import type { CartItem } from "@/types/cart";

type AddToCartProps = {
  product: Omit<CartItem, "qty">;
};

export default function AddToCart({ product }: AddToCartProps) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="bg-black text-white px-6 py-2 mt-4"
    >
      Add to Cart
    </button>
  );
}

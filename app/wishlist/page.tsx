"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useWishlist } from "@/lib/wishlist-context";
import { products } from "@/mock/products";
import { ProductCard } from "@/components/product/product-card";

export default function WishlistPage() {
  const { ids } = useWishlist();
  const wishlisted = products.filter((p) => ids.has(p.id));

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-bold text-3xl text-[#1C0A2E] mb-8">
          My Wishlist <span className="text-neutral-400 font-normal text-xl">({ids.size} items)</span>
        </h1>

        {wishlisted.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-16 h-16 text-neutral-200 mx-auto mb-4" />
            <h2 className="font-semibold text-xl text-[#1C0A2E] mb-2">Your wishlist is empty</h2>
            <p className="text-neutral-500 mb-8">Save wigs you love by tapping the heart icon</p>
            <Link href="/collections/bestsellers" className="bg-[#1C0A2E] text-white px-8 py-4 rounded-full font-bold hover:bg-[#D63E8F] transition-colors">
              Explore Wigs
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {wishlisted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

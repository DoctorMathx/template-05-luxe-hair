import { getFeaturedProducts } from "@/mock/products";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function FeaturedProducts() {
  const products = getFeaturedProducts();

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-2">Customer Favourites</p>
            <h2 className="font-bold text-3xl lg:text-4xl text-[#1C0A2E]">Bestsellers</h2>
          </div>
          <Link
            href="/collections/bestsellers"
            className="hidden sm:inline-flex text-sm font-medium text-neutral-600 hover:text-[#D63E8F] transition-colors border-b border-transparent hover:border-[#D63E8F]"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10 sm:hidden">
          <Link
            href="/collections/bestsellers"
            className="inline-block border border-[#1C0A2E] text-[#1C0A2E] px-8 py-3 rounded-full text-sm font-semibold hover:bg-[#1C0A2E] hover:text-white transition-colors"
          >
            View All Bestsellers
          </Link>
        </div>
      </div>
    </section>
  );
}

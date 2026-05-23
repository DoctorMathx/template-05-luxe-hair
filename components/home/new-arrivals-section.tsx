import { getNewArrivals } from "@/mock/products";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function NewArrivalsSection() {
  const products = getNewArrivals();

  return (
    <section className="py-16 lg:py-24 bg-[#FDF0F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-2">Just Landed</p>
            <h2 className="font-bold text-3xl lg:text-4xl text-[#1C0A2E]">New Arrivals</h2>
          </div>
          <Link
            href="/collections/new-arrivals"
            className="hidden sm:inline-flex text-sm font-medium text-neutral-600 hover:text-[#D63E8F] transition-colors border-b border-transparent hover:border-[#D63E8F]"
          >
            See All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

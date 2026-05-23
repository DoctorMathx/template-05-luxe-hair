"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { products } from "@/mock/products";
import { ProductCard } from "@/components/product/product-card";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.hairTexture?.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.laceSize?.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <p className="text-[#D63E8F] text-xs uppercase tracking-widest font-semibold mb-2">Search Results</p>
          <h1 className="font-bold text-2xl sm:text-3xl text-[#1C0A2E]">
            {query ? `Results for "${query}"` : "Search our collection"}
          </h1>
          {query && (
            <p className="text-neutral-500 mt-2 text-sm">
              {results.length === 0 ? "No products found" : `${results.length} product${results.length !== 1 ? "s" : ""} found`}
            </p>
          )}
        </div>

        {!query && (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-neutral-200 mx-auto mb-4" />
            <p className="text-neutral-500">Enter a search term above to find wigs</p>
          </div>
        )}

        {query && results.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-neutral-200 mx-auto mb-4" />
            <p className="font-semibold text-lg text-neutral-600 mb-2">No results for &ldquo;{query}&rdquo;</p>
            <p className="text-neutral-400 text-sm">Try searching for textures, lengths, or styles</p>
          </div>
        )}

        {results.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-[#D63E8F] border-t-transparent rounded-full animate-spin" /></div>}>
      <SearchResults />
    </Suspense>
  );
}

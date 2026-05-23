"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/types";

const TEXTURES = ["Straight", "Body Wave", "Deep Wave", "Water Wave", "Curly", "Kinky Curly", "Loose Deep Wave", "Kinky Straight"];
const LACE_SIZES = ["4×4 HD Lace", "5×5 HD Lace", "6×5 HD Lace", "13×4 HD Lace", "13×6 HD Lace", "360 Full Lace", "No Lace"];
const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "new", label: "Newest First" },
];

interface CollectionClientProps {
  products: Product[];
  collectionName: string;
}

export function CollectionClient({ products, collectionName }: CollectionClientProps) {
  const [selectedTextures, setSelectedTextures] = useState<string[]>([]);
  const [selectedLace, setSelectedLace] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(400000);
  const [sort, setSort] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];

    if (selectedTextures.length > 0) {
      list = list.filter((p) => p.hairTexture && selectedTextures.includes(p.hairTexture));
    }
    if (selectedLace.length > 0) {
      list = list.filter((p) => p.laceSize && selectedLace.includes(p.laceSize));
    }
    list = list.filter((p) => {
      const v = p.variants.find((vv) => vv.id === p.defaultVariantId) ?? p.variants[0];
      return v.price.amount <= maxPrice;
    });

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => {
          const av = a.variants.find((v) => v.id === a.defaultVariantId) ?? a.variants[0];
          const bv = b.variants.find((v) => v.id === b.defaultVariantId) ?? b.variants[0];
          return av.price.amount - bv.price.amount;
        });
        break;
      case "price-desc":
        list.sort((a, b) => {
          const av = a.variants.find((v) => v.id === a.defaultVariantId) ?? a.variants[0];
          const bv = b.variants.find((v) => v.id === b.defaultVariantId) ?? b.variants[0];
          return bv.price.amount - av.price.amount;
        });
        break;
      case "rating":
        list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      case "new":
        list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return list;
  }, [products, selectedTextures, selectedLace, maxPrice, sort]);

  const toggleFilter = (arr: string[], setArr: (a: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const hasFilters = selectedTextures.length > 0 || selectedLace.length > 0 || maxPrice < 400000;
  const clearFilters = () => {
    setSelectedTextures([]);
    setSelectedLace([]);
    setMaxPrice(400000);
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between py-4 border-b border-neutral-100 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-[#D63E8F] transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {hasFilters && (
              <span className="bg-[#D63E8F] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {selectedTextures.length + selectedLace.length + (maxPrice < 400000 ? 1 : 0)}
              </span>
            )}
          </button>
          {hasFilters && (
            <button onClick={clearFilters} className="text-xs text-neutral-400 hover:text-red-500 transition-colors flex items-center gap-1">
              <X className="w-3 h-3" /> Clear all
            </button>
          )}
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm text-neutral-500">{filtered.length} products</p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-sm border border-neutral-200 rounded-full px-4 py-2 focus:outline-none focus:border-[#D63E8F] bg-white"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter panel */}
      {filtersOpen && (
        <div className="bg-[#FDF0F7] rounded-2xl p-6 mb-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {/* Texture */}
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-neutral-500 mb-3">Hair Texture</p>
              <div className="flex flex-wrap gap-2">
                {TEXTURES.map((t) => (
                  <button
                    key={t}
                    onClick={() => toggleFilter(selectedTextures, setSelectedTextures, t)}
                    className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
                      selectedTextures.includes(t)
                        ? "bg-[#1C0A2E] text-white border-[#1C0A2E]"
                        : "border-neutral-200 text-neutral-600 hover:border-[#D63E8F]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Lace */}
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-neutral-500 mb-3">Lace Type</p>
              <div className="flex flex-wrap gap-2">
                {LACE_SIZES.map((l) => (
                  <button
                    key={l}
                    onClick={() => toggleFilter(selectedLace, setSelectedLace, l)}
                    className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
                      selectedLace.includes(l)
                        ? "bg-[#1C0A2E] text-white border-[#1C0A2E]"
                        : "border-neutral-200 text-neutral-600 hover:border-[#D63E8F]"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-neutral-500 mb-3">
                Max Price: <span className="text-[#1C0A2E] normal-case tracking-normal">₦{maxPrice.toLocaleString("en-NG")}</span>
              </p>
              <input
                type="range"
                min={50000}
                max={400000}
                step={10000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#D63E8F]"
              />
              <div className="flex justify-between text-xs text-neutral-400 mt-1">
                <span>₦50,000</span>
                <span>₦400,000</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Products */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl font-semibold text-neutral-400 mb-2">No products found</p>
          <p className="text-sm text-neutral-400">Try adjusting your filters</p>
          <button onClick={clearFilters} className="mt-4 text-[#D63E8F] text-sm font-medium hover:underline">
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

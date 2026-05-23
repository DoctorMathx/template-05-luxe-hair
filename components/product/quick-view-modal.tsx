"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag, Star } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast-context";
import { formatMoney, variantLabel } from "@/lib/utils";
import type { Product, ProductVariant } from "@/lib/types";

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: () => void;
}

export function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants.find((v) => v.id === product.defaultVariantId) ?? product.variants[0]
  );
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleAdd = () => {
    if (!selectedVariant.available) return;
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      quantity: 1,
      productName: product.name,
      variantLabel: variantLabel(selectedVariant),
      price: selectedVariant.price,
      image: product.images[0],
      slug: product.slug,
    });
    showToast(`${product.name} added to bag`);
    onAddToCart();
  };

  const lengths = [...new Set(product.variants.map((v) => v.length).filter(Boolean))];

  return (
    <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 fade-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid sm:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative rounded-tl-3xl rounded-bl-3xl overflow-hidden bg-[#FDF0F7]" style={{ aspectRatio: "4/5" }}>
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover object-top"
              onError={(e) => {
                const el = e.target as HTMLImageElement;
                if (!el.src.includes("placeholder-wig.svg")) el.src = "/placeholder-wig.svg";
              }}
            />
          </div>

          {/* Details */}
          <div className="p-6 flex flex-col justify-between">
            <div>
              {product.hairTexture && (
                <p className="text-[10px] uppercase tracking-widest text-[#D63E8F] font-semibold mb-2">
                  {product.hairTexture} · {product.laceSize}
                </p>
              )}
              <h2 className="font-bold text-lg text-[#1C0A2E] leading-snug">{product.name}</h2>

              {product.rating && (
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < Math.round(product.rating!) ? "fill-[#D63E8F] text-[#D63E8F]" : "text-neutral-200"}`} />
                    ))}
                  </div>
                  <span className="text-xs text-neutral-500">{product.rating} ({product.reviewCount?.toLocaleString()} reviews)</span>
                </div>
              )}

              <div className="flex items-center gap-3 mt-3">
                <span className="font-bold text-2xl text-[#1C0A2E]">{formatMoney(selectedVariant.price)}</span>
                {selectedVariant.compareAtPrice && (
                  <span className="text-sm text-neutral-400 line-through">{formatMoney(selectedVariant.compareAtPrice)}</span>
                )}
              </div>

              <p className="text-sm text-neutral-600 mt-3 leading-relaxed line-clamp-3">{product.shortDescription}</p>

              {/* Length selector */}
              {lengths.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-2">
                    Length: <span className="text-[#1C0A2E] normal-case tracking-normal">{selectedVariant.length}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {lengths.map((len) => {
                      const v = product.variants.find((vv) => vv.length === len);
                      const isSelected = selectedVariant.length === len;
                      return (
                        <button
                          key={len}
                          onClick={() => { if (v) setSelectedVariant(v); }}
                          disabled={!v?.available}
                          className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
                            isSelected
                              ? "bg-[#1C0A2E] text-white border-[#1C0A2E]"
                              : v?.available
                              ? "border-neutral-200 text-neutral-700 hover:border-[#D63E8F]"
                              : "border-neutral-100 text-neutral-300 cursor-not-allowed line-through"
                          }`}
                        >
                          {len}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Hair details */}
              <div className="mt-4 space-y-1.5">
                {product.density && (
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500">Density</span>
                    <span className="font-medium text-neutral-800">{product.density}</span>
                  </div>
                )}
                {product.hairOrigin && (
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500">Hair Origin</span>
                    <span className="font-medium text-neutral-800">{product.hairOrigin}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3 mt-6">
              <button
                onClick={handleAdd}
                disabled={!selectedVariant.available}
                className="w-full flex items-center justify-center gap-2 bg-[#1C0A2E] text-white py-3.5 rounded-full font-semibold text-sm hover:bg-[#D63E8F] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4 h-4" />
                {selectedVariant.available ? "Add to Bag" : "Out of Stock"}
              </button>
              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="block w-full text-center text-sm text-neutral-600 hover:text-[#D63E8F] transition-colors py-1"
              >
                View Full Details →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

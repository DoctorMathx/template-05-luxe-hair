"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Eye, Star, ShoppingBag } from "lucide-react";
import { useWishlist } from "@/lib/wishlist-context";
import { useToast } from "@/lib/toast-context";
import { useCart } from "@/lib/cart-context";
import { formatMoney, variantLabel } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { QuickViewModal } from "./quick-view-modal";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { toggle, isWishlisted } = useWishlist();
  const { showToast } = useToast();
  const { addItem, openCart } = useCart();
  const [hovered, setHovered] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [adding, setAdding] = useState(false);

  const wished = isWishlisted(product.id);
  const defaultVariant = product.variants.find((v) => v.id === product.defaultVariantId) ?? product.variants[0];
  const discountPct = defaultVariant.compareAtPrice
    ? Math.round((1 - defaultVariant.price.amount / defaultVariant.compareAtPrice.amount) * 100)
    : null;

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
    showToast(wished ? "Removed from wishlist" : `Saved to wishlist ♡`, wished ? "info" : "success");
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!defaultVariant.available) return;
    addItem({
      productId: product.id,
      variantId: defaultVariant.id,
      quantity: 1,
      productName: product.name,
      variantLabel: variantLabel(defaultVariant),
      price: defaultVariant.price,
      image: product.images[0],
      slug: product.slug,
    });
    showToast(`${product.name} added to bag ✓`);
    setAdding(true);
    setTimeout(() => setAdding(false), 1800);
    openCart();
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true);
  };

  const activeImg = hovered && product.images[1] ? product.images[1] : product.images[0];

  return (
    <>
      <div
        className="group relative flex flex-col"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* ── Image container ── */}
        <div className="relative overflow-hidden rounded-2xl bg-[#FDF0F7]" style={{ aspectRatio: "4/5" }}>
          <Link href={`/products/${product.slug}`} className="block w-full h-full">
            <Image
              src={activeImg}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              onError={(e) => {
                const el = e.target as HTMLImageElement;
                if (!el.src.includes("placeholder-wig.svg")) el.src = "/placeholder-wig.svg";
              }}
            />
          </Link>

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 pointer-events-none">
            {product.isNew && (
              <span className="bg-[#1C0A2E] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                New
              </span>
            )}
            {discountPct && (
              <span className="text-white text-[9px] font-bold px-2.5 py-1 rounded-full" style={{ background: "linear-gradient(135deg,#D63E8F,#9B27C4)" }}>
                -{discountPct}%
              </span>
            )}
            {product.isBestSeller && !product.isNew && (
              <span className="bg-white/95 text-[#D63E8F] text-[9px] font-bold px-2.5 py-1 rounded-full border border-[#D63E8F]/30">
                ✦ Bestseller
              </span>
            )}
          </div>

          {/* Wishlist always visible; quick-view hidden on mobile, shown on hover desktop */}
          <div className="absolute top-2.5 right-2.5 flex flex-col gap-2">
            <button
              onClick={handleWishlist}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full shadow-md flex items-center justify-center transition-all active:scale-90 ${
                wished
                  ? "text-white"
                  : "bg-white/90 text-neutral-600 hover:bg-white hover:text-[#D63E8F]"
              }`}
              style={wished ? { background: "linear-gradient(135deg,#D63E8F,#9B27C4)" } : undefined}
              aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
            >
              <Heart className={`w-3.5 h-3.5 ${wished ? "fill-white" : ""}`} />
            </button>
            <button
              onClick={handleQuickView}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 shadow-md flex items-center justify-center text-neutral-600 hover:bg-white hover:text-[#D63E8F] transition-all active:scale-90 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 duration-200 hidden sm:flex"
              aria-label="Quick view"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom CTA — slides up on desktop hover; always visible on mobile */}
          <div className="absolute bottom-0 left-0 right-0">
            {/* Desktop: slides up */}
            <button
              onClick={handleQuickAdd}
              disabled={!defaultVariant.available || adding}
              className={`hidden sm:flex w-full items-center justify-center gap-2 py-3 text-xs font-bold tracking-wide text-white transition-all translate-y-full group-hover:translate-y-0 duration-300 active:scale-95 ${
                adding ? "opacity-80" : ""
              } ${!defaultVariant.available ? "cursor-not-allowed opacity-50" : ""}`}
              style={{ background: adding ? "linear-gradient(135deg,#22c55e,#16a34a)" : "linear-gradient(135deg,#D63E8F,#9B27C4)" }}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {adding ? "Added ✓" : !defaultVariant.available ? "Out of Stock" : "Quick Add"}
            </button>
            {/* Mobile: always shown, compact */}
            <button
              onClick={handleQuickAdd}
              disabled={!defaultVariant.available || adding}
              className={`sm:hidden flex w-full items-center justify-center gap-1.5 py-2.5 text-[11px] font-bold text-white active:scale-95 transition-all ${
                !defaultVariant.available ? "opacity-50 cursor-not-allowed" : ""
              }`}
              style={{ background: adding ? "linear-gradient(135deg,#22c55e,#16a34a)" : "linear-gradient(135deg,rgba(214,62,143,0.92),rgba(155,39,196,0.92))", backdropFilter: "blur(4px)" }}
            >
              <ShoppingBag className="w-3 h-3" />
              {adding ? "Added ✓" : "Add to Bag"}
            </button>
          </div>
        </div>

        {/* ── Product Info ── */}
        <div className="mt-3 px-0.5 flex-1 flex flex-col">
          {product.hairTexture && (
            <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#D63E8F] font-bold mb-1">
              {product.hairTexture} · {product.laceSize}
            </p>
          )}
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-xs sm:text-sm font-semibold text-[#1C0A2E] hover:text-[#D63E8F] transition-colors line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>

          {product.rating && (
            <div className="flex items-center gap-1 mt-1.5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${
                      i < Math.round(product.rating!) ? "fill-[#D63E8F] text-[#D63E8F]" : "text-neutral-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] text-neutral-400">({product.reviewCount?.toLocaleString()})</span>
            </div>
          )}

          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold text-sm sm:text-base text-[#1C0A2E]">
              {formatMoney(defaultVariant.price)}
            </span>
            {defaultVariant.compareAtPrice && (
              <span className="text-xs text-neutral-400 line-through">
                {formatMoney(defaultVariant.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </div>

      {quickViewOpen && (
        <QuickViewModal
          product={product}
          onClose={() => setQuickViewOpen(false)}
          onAddToCart={() => { openCart(); setQuickViewOpen(false); }}
        />
      )}
    </>
  );
}

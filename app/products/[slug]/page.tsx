"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, ShoppingBag, Star, ChevronDown, Truck, RotateCcw, Shield, Check } from "lucide-react";
import { getProductBySlug, products } from "@/mock/products";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useToast } from "@/lib/toast-context";
import { formatMoney, variantLabel } from "@/lib/utils";
import { ProductCard } from "@/components/product/product-card";
import type { ProductVariant } from "@/lib/types";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants.find((v) => v.id === product.defaultVariantId) ?? product.variants[0]
  );
  const [activeImage, setActiveImage] = useState(0);
  const [addedAnim, setAddedAnim] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>("description");

  const { addItem, openCart } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const { showToast } = useToast();
  const wished = isWishlisted(product.id);

  const discountPct =
    selectedVariant.compareAtPrice
      ? Math.round((1 - selectedVariant.price.amount / selectedVariant.compareAtPrice.amount) * 100)
      : null;

  const lengths = [...new Set(product.variants.map((v) => v.length).filter(Boolean))];
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.collections.some((c) => product.collections.includes(c)))
    .slice(0, 4);

  const handleAddToCart = () => {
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
    showToast(`${product.name} added to your bag`);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 2000);
    openCart();
  };

  const handleWishlist = () => {
    toggle(product.id);
    showToast(wished ? "Removed from wishlist" : `${product.name} saved to wishlist`, wished ? "info" : "success");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex gap-2 text-xs text-neutral-400">
          <Link href="/" className="hover:text-[#D63E8F]">Home</Link>
          <span>/</span>
          <Link href="/collections/bestsellers" className="hover:text-[#D63E8F]">Shop</Link>
          <span>/</span>
          <span className="text-neutral-600 line-clamp-1">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="hidden sm:flex flex-col gap-3 w-16 flex-shrink-0">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === i ? "border-[#D63E8F]" : "border-transparent"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      fill
                      className="object-cover object-top"
                      onError={(e) => {
                        const el = e.target as HTMLImageElement;
                        if (!el.src.includes("placeholder-wig.svg")) el.src = "/placeholder-wig.svg";
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Main image */}
            <div className="flex-1 relative rounded-3xl overflow-hidden bg-[#FDF0F7]" style={{ aspectRatio: "4/5" }}>
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                className="object-cover object-top"
                priority
                onError={(e) => {
                  const el = e.target as HTMLImageElement;
                  if (!el.src.includes("placeholder-wig.svg")) el.src = "/placeholder-wig.svg";
                }}
              />
              {discountPct && (
                <div className="absolute top-4 left-4 bg-[#D63E8F] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  -{discountPct}% OFF
                </div>
              )}
              {product.isNew && (
                <div className="absolute top-4 left-4 bg-[#1C0A2E] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  NEW
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="py-2">
            {/* Top */}
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                {product.hairTexture && (
                  <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-2">
                    {product.hairTexture} · {product.laceSize}
                  </p>
                )}
                <h1 className="font-bold text-2xl sm:text-3xl text-[#1C0A2E] leading-snug">{product.name}</h1>
              </div>
              <button
                onClick={handleWishlist}
                className={`flex-shrink-0 w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all ${
                  wished ? "bg-[#D63E8F] border-[#D63E8F] text-white" : "border-neutral-200 text-neutral-500 hover:border-[#D63E8F]"
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-5 h-5 ${wished ? "fill-white" : ""}`} />
              </button>
            </div>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating!) ? "fill-[#D63E8F] text-[#D63E8F]" : "text-neutral-200"}`} />
                  ))}
                </div>
                <span className="text-sm text-neutral-600">
                  {product.rating} ({product.reviewCount?.toLocaleString()} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-end gap-3 mb-6">
              <span className="font-black text-3xl text-[#1C0A2E]">{formatMoney(selectedVariant.price)}</span>
              {selectedVariant.compareAtPrice && (
                <>
                  <span className="text-lg text-neutral-400 line-through">{formatMoney(selectedVariant.compareAtPrice)}</span>
                  <span className="text-sm font-bold text-[#D63E8F]">Save {discountPct}%</span>
                </>
              )}
            </div>

            {/* Hair specs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {[
                { label: "Hair Type", value: product.hairTexture },
                { label: "Lace Size", value: product.laceSize },
                { label: "Density", value: product.density },
                { label: "Length Type", value: product.hairLength },
                { label: "Origin", value: product.hairOrigin },
              ].filter((s) => s.value).map((spec) => (
                <div key={spec.label} className="bg-[#FDF0F7] rounded-xl p-3">
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest">{spec.label}</p>
                  <p className="text-sm font-semibold text-[#1C0A2E] mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Length selector */}
            {lengths.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-[#1C0A2E]">
                    Length: <span className="text-[#D63E8F]">{selectedVariant.length}</span>
                  </p>
                  <Link href="/length-guide" className="text-xs text-[#D63E8F] hover:underline">
                    Length Guide
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {lengths.map((len) => {
                    const v = product.variants.find((vv) => vv.length === len);
                    const isSelected = selectedVariant.length === len;
                    return (
                      <button
                        key={len}
                        onClick={() => { if (v) setSelectedVariant(v); }}
                        disabled={!v?.available}
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                          isSelected
                            ? "bg-[#1C0A2E] text-white border-[#1C0A2E]"
                            : v?.available
                            ? "border-neutral-200 text-neutral-700 hover:border-[#D63E8F] hover:text-[#D63E8F]"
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

            {/* CTA */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={!selectedVariant.available}
                style={addedAnim ? { background: "linear-gradient(135deg,#22c55e,#16a34a)" } : selectedVariant.available ? { background: "linear-gradient(135deg,#D63E8F,#9B27C4)", boxShadow: "0 6px 24px rgba(214,62,143,0.35)" } : undefined}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-full font-bold text-sm transition-all active:scale-95 ${
                  addedAnim
                    ? "text-white"
                    : selectedVariant.available
                    ? "text-white hover:opacity-90"
                    : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
                }`}
              >
                {addedAnim ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Bag!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    {selectedVariant.available ? "Add to Bag" : "Out of Stock"}
                  </>
                )}
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { icon: Truck, text: "Free delivery over ₦50k" },
                { icon: RotateCcw, text: "7-day returns" },
                { icon: Shield, text: "100% authentic hair" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center text-center p-3 rounded-xl border border-neutral-100">
                  <Icon className="w-5 h-5 text-[#D63E8F] mb-1" />
                  <p className="text-[10px] text-neutral-600 leading-tight">{text}</p>
                </div>
              ))}
            </div>

            {/* Accordion */}
            {[
              {
                id: "description",
                title: "Product Description",
                content: product.description,
              },
              {
                id: "care",
                title: "Care Instructions",
                content: product.careInstructions?.join("\n") ?? "",
              },
              {
                id: "shipping",
                title: "Shipping & Delivery",
                content: "We deliver across Nigeria in 2–5 business days. Lagos & Abuja typically receive orders in 1–2 days. Pay on delivery is available in Lagos and Abuja. Orders above ₦50,000 qualify for free delivery.",
              },
            ].map((section) => (
              <div key={section.id} className="border-t border-neutral-100">
                <button
                  onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                  className="flex items-center justify-between w-full py-4 text-sm font-semibold text-left"
                >
                  {section.title}
                  <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform ${expandedSection === section.id ? "rotate-180" : ""}`} />
                </button>
                {expandedSection === section.id && (
                  <div className="pb-4 text-sm text-neutral-600 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="font-bold text-2xl lg:text-3xl text-[#1C0A2E] mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

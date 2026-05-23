"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatMoney } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, itemCount, subtotal } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeCart} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#D63E8F]" />
            <h2 className="font-semibold text-lg">Your Bag ({itemCount})</h2>
          </div>
          <button onClick={closeCart} className="p-1.5 hover:bg-neutral-100 rounded-full transition-colors" aria-label="Close cart">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <ShoppingBag className="w-16 h-16 text-neutral-200" />
              <div>
                <p className="font-semibold text-neutral-800">Your bag is empty</p>
                <p className="text-sm text-neutral-500 mt-1">Add some gorgeous wigs to get started</p>
              </div>
              <button
                onClick={closeCart}
                className="mt-2 bg-[#1C0A2E] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#D63E8F] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variantId}`} className="flex gap-4">
                  <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-neutral-100 flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.productName}
                      fill
                      className="object-cover object-top"
                      onError={(e) => {
                        const el = e.target as HTMLImageElement;
                        if (!el.src.includes("placeholder-wig.svg")) el.src = "/placeholder-wig.svg";
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      className="text-sm font-semibold text-neutral-900 hover:text-[#D63E8F] line-clamp-2 transition-colors"
                      onClick={closeCart}
                    >
                      {item.productName}
                    </Link>
                    <p className="text-xs text-neutral-500 mt-0.5">{item.variantLabel}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-neutral-200 rounded-full overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          className="px-2.5 py-1 hover:bg-neutral-50 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-sm font-medium min-w-[2rem] text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="px-2.5 py-1 hover:bg-neutral-50 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-semibold text-sm text-[#D63E8F]">
                        {formatMoney({ amount: item.price.amount * item.quantity, currency: "NGN" })}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId, item.variantId)}
                    className="self-start p-1 text-neutral-400 hover:text-red-500 transition-colors"
                    aria-label="Remove item"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t px-6 py-5 space-y-3 bg-[#FDF0F7]">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-600">Subtotal</span>
              <span className="font-semibold text-lg text-[#D63E8F]">{formatMoney(subtotal)}</span>
            </div>
            <p className="text-xs text-neutral-500">Shipping calculated at checkout. Free delivery above ₦50,000.</p>
            <Link
              href="/checkout"
              className="block w-full bg-[#1C0A2E] text-white text-center py-3.5 rounded-full font-semibold hover:bg-[#D63E8F] transition-colors"
              onClick={closeCart}
            >
              Checkout
            </Link>
            <Link
              href="/cart"
              className="block w-full border border-neutral-300 text-center py-3 rounded-full text-sm font-medium hover:border-[#D63E8F] hover:text-[#D63E8F] transition-colors"
              onClick={closeCart}
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

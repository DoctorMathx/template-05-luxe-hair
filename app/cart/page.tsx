"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X, ShoppingBag, ArrowLeft, Tag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatMoney, formatMoneyAmount } from "@/lib/utils";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, itemCount } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const shippingFree = subtotal.amount >= 50000;
  const shippingCost = shippingFree ? 0 : 5000;
  const discount = promoApplied ? Math.round(subtotal.amount * 0.1) : 0;
  const total = subtotal.amount - discount + shippingCost;

  const applyPromo = () => {
    if (promoCode.toUpperCase() === "LUXE10") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try LUXE10 for 10% off.");
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
        <ShoppingBag className="w-20 h-20 text-neutral-200 mb-6" />
        <h2 className="font-bold text-2xl text-[#1C0A2E] mb-2">Your bag is empty</h2>
        <p className="text-neutral-500 mb-8">Add some gorgeous wigs to get started!</p>
        <Link
          href="/collections/bestsellers"
          className="bg-[#1C0A2E] text-white px-8 py-4 rounded-full font-bold hover:bg-[#D63E8F] transition-colors"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF0F7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/collections/bestsellers" className="text-neutral-400 hover:text-[#D63E8F] transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-bold text-2xl sm:text-3xl text-[#1C0A2E]">
            Shopping Bag <span className="text-neutral-400 font-normal text-xl">({itemCount} items)</span>
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={`${item.productId}-${item.variantId}`} className="bg-white rounded-2xl p-5 flex gap-5">
                <div className="relative w-24 h-28 rounded-xl overflow-hidden bg-neutral-100 flex-shrink-0">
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
                  <div className="flex justify-between gap-3">
                    <Link href={`/products/${item.slug}`} className="font-semibold text-[#1C0A2E] hover:text-[#D63E8F] transition-colors line-clamp-2 text-sm sm:text-base">
                      {item.productName}
                    </Link>
                    <button onClick={() => removeItem(item.productId, item.variantId)} className="text-neutral-300 hover:text-red-400 transition-colors flex-shrink-0">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">{item.variantLabel}</p>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-neutral-200 rounded-full overflow-hidden">
                      <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)} className="px-3 py-1.5 hover:bg-neutral-50">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm font-semibold min-w-[3rem] text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)} className="px-3 py-1.5 hover:bg-neutral-50">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="font-bold text-[#D63E8F]">{formatMoney({ amount: item.price.amount * item.quantity, currency: "NGN" })}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="space-y-4">
            {/* Promo */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#D63E8F]" />
                Promo Code
              </h3>
              {promoApplied ? (
                <div className="flex items-center justify-between bg-emerald-50 text-emerald-700 px-4 py-3 rounded-xl text-sm font-medium">
                  <span>LUXE10 applied — 10% off!</span>
                  <button onClick={() => { setPromoApplied(false); setPromoCode(""); }} className="text-emerald-400 hover:text-emerald-600">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <input
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="Enter code"
                      className="flex-1 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#D63E8F]"
                    />
                    <button onClick={applyPromo} className="bg-[#1C0A2E] text-white px-4 rounded-xl text-sm font-medium hover:bg-[#D63E8F] transition-colors">
                      Apply
                    </button>
                  </div>
                  {promoError && <p className="text-xs text-red-500 mt-2">{promoError}</p>}
                </>
              )}
            </div>

            {/* Order summary */}
            <div className="bg-white rounded-2xl p-5">
              <h3 className="font-bold text-lg mb-4">Order Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Subtotal ({itemCount} items)</span>
                  <span>{formatMoney(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-600">Discount (10%)</span>
                    <span className="text-emerald-600">-{formatMoneyAmount(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Delivery</span>
                  <span className={shippingFree ? "text-emerald-600 font-medium" : ""}>{shippingFree ? "Free" : formatMoneyAmount(shippingCost)}</span>
                </div>
                {!shippingFree && (
                  <p className="text-xs text-[#D63E8F] bg-[#FDF0F7] rounded-lg px-3 py-2">
                    Add {formatMoneyAmount(50000 - subtotal.amount)} more for free delivery!
                  </p>
                )}
                <div className="border-t pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-[#D63E8F]">{formatMoneyAmount(total)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="block w-full text-center bg-[#1C0A2E] text-white py-4 rounded-full font-bold mt-5 hover:bg-[#D63E8F] transition-colors"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

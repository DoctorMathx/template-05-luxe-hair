"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getSaleProducts } from "@/mock/products";
import { ProductCard } from "@/components/product/product-card";

const SALE_END = new Date("2026-07-01T04:00:00.000Z");

function getTimeLeft(end: Date) {
  const diff = Math.max(0, end.getTime() - Date.now());
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);
  return { d, h, m, s };
}

function Digit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-white font-black text-2xl sm:text-3xl w-14 sm:w-16 h-14 sm:h-16 flex items-center justify-center rounded-xl tabular-nums" style={{background: "linear-gradient(135deg, #D63E8F, #9B27C4)"}}>
        {String(value).padStart(2, "0")}
      </div>
      <p className="text-neutral-500 text-[10px] uppercase tracking-widest mt-1.5">{label}</p>
    </div>
  );
}

export function FlashSaleSection() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const products = getSaleProducts().slice(0, 4);

  useEffect(() => {
    setMounted(true);
    setTime(getTimeLeft(SALE_END));
    const t = setInterval(() => setTime(getTimeLeft(SALE_END)), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="rounded-3xl p-8 lg:p-12 mb-10 flex flex-col lg:flex-row items-center justify-between gap-8" style={{background: "linear-gradient(135deg, #1C0A2E 0%, #6B1577 50%, #1C0A2E 100%)"}}>
          <div>
            <span className="inline-block bg-[#D63E8F] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-3">
              Flash Sale
            </span>
            <h2 className="font-bold text-3xl lg:text-4xl text-white">Up to 40% Off</h2>
            <p className="text-neutral-400 mt-2 text-sm">Premium human hair wigs at exceptional prices. Limited stock.</p>
          </div>

          <div className="flex items-center gap-3">
            {mounted ? (
              <>
                <Digit value={time.d} label="Days" />
                <span className="text-[#D63E8F] font-black text-2xl mb-4">:</span>
                <Digit value={time.h} label="Hrs" />
                <span className="text-[#D63E8F] font-black text-2xl mb-4">:</span>
                <Digit value={time.m} label="Min" />
                <span className="text-[#D63E8F] font-black text-2xl mb-4">:</span>
                <Digit value={time.s} label="Sec" />
              </>
            ) : (
              <>
                <Digit value={0} label="Days" />
                <span className="text-[#D63E8F] font-black text-2xl mb-4">:</span>
                <Digit value={0} label="Hrs" />
                <span className="text-[#D63E8F] font-black text-2xl mb-4">:</span>
                <Digit value={0} label="Min" />
                <span className="text-[#D63E8F] font-black text-2xl mb-4">:</span>
                <Digit value={0} label="Sec" />
              </>
            )}
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/collections/sale"
            className="inline-block text-white px-10 py-4 rounded-full font-bold text-sm hover:opacity-90 transition-opacity active:scale-95"
            style={{ background: "linear-gradient(135deg,#D63E8F,#9B27C4)", boxShadow: "0 6px 24px rgba(214,62,143,0.4)" }}
          >
            Shop All Sale Items →
          </Link>
        </div>
      </div>
    </section>
  );
}

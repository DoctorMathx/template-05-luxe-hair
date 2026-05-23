"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Image from "next/image";

export function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("luxehair-newsletter-dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem("luxehair-newsletter-dismissed", "1");
    setVisible(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    sessionStorage.setItem("luxehair-newsletter-dismissed", "1");
    setTimeout(() => setVisible(false), 2500);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleDismiss} />
      <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden max-w-lg w-full animate-in slide-in-from-bottom-8 fade-in duration-500">
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white text-neutral-600 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid sm:grid-cols-2">
          {/* Image side */}
          <div className="relative h-48 sm:h-full min-h-[200px] bg-[#1C0A2E]">
            <Image
              src="/images/pexels-photo-13221799.jpg"
              alt="Premium wigs"
              fill
              className="object-cover opacity-70"
            />
            <div className="absolute inset-0 flex items-end p-6">
              <p className="text-white font-bold text-2xl leading-tight">
                10% OFF<br />
                <span className="text-[#D63E8F]">Your First Order</span>
              </p>
            </div>
          </div>

          {/* Content side */}
          <div className="p-7 flex flex-col justify-center">
            {submitted ? (
              <div className="text-center">
                <div className="text-4xl mb-3">✨</div>
                <h3 className="font-bold text-xl text-[#1C0A2E] mb-2">Welcome to the family!</h3>
                <p className="text-sm text-neutral-500">Your discount code has been sent to your email.</p>
              </div>
            ) : (
              <>
                <h3 className="font-bold text-xl text-[#1C0A2E] mb-2">
                  Join LuxeHair VIP
                </h3>
                <p className="text-sm text-neutral-600 mb-5 leading-relaxed">
                  Get 10% off your first order, exclusive restocking alerts, and wig care tips — straight to your inbox.
                </p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full border border-neutral-200 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F] transition-colors"
                  />
                  <button
                    type="submit"
                    className="w-full text-white py-3 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity active:scale-95"
                    style={{ background: "linear-gradient(135deg,#D63E8F,#9B27C4)" }}
                  >
                    Claim My 10% Off ✦
                  </button>
                </form>
                <button
                  onClick={handleDismiss}
                  className="mt-3 text-xs text-neutral-400 hover:text-neutral-600 text-center w-full transition-colors"
                >
                  No thanks, I&apos;ll pay full price
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

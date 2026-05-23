"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { formatMoney, formatMoneyAmount } from "@/lib/utils";
import { Check, ChevronRight } from "lucide-react";

const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT (Abuja)", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara",
  "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau",
  "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

const STEPS = ["Contact", "Shipping", "Payment"];

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);

  const [contact, setContact] = useState({ email: "", phone: "" });
  const [shipping, setShipping] = useState({ firstName: "", lastName: "", address: "", city: "", state: "", postalCode: "" });
  const [payment, setPayment] = useState({ method: "card" });

  const shippingFree = subtotal.amount >= 50000;
  const shippingCost = shippingFree ? 0 : 5000;
  const total = subtotal.amount + shippingCost;

  const handleOrder = () => {
    clearCart();
    router.push("/checkout/success");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <p className="text-xl font-semibold mb-4">Your bag is empty</p>
        <Link href="/" className="text-[#D63E8F] font-medium hover:underline">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF0F7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Logo */}
        <Link href="/" className="inline-block font-bold text-xl text-[#1C0A2E] mb-8">
          LUXE<span className="text-[#D63E8F]">HAIR</span>
        </Link>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left */}
          <div className="lg:col-span-3">
            {/* Steps */}
            <div className="flex items-center gap-2 mb-8">
              {STEPS.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    i < step ? "bg-emerald-500 text-white" : i === step ? "bg-[#D63E8F] text-white" : "bg-neutral-200 text-neutral-500"
                  }`}>
                    {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
                  </div>
                  <span className={`text-sm font-medium ${i === step ? "text-[#D63E8F]" : i < step ? "text-neutral-600" : "text-neutral-400"}`}>{s}</span>
                  {i < STEPS.length - 1 && <ChevronRight className="w-4 h-4 text-neutral-300" />}
                </div>
              ))}
            </div>

            {/* Step 0: Contact */}
            {step === 0 && (
              <div className="bg-white rounded-2xl p-6">
                <h2 className="font-bold text-lg mb-5">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Email Address</label>
                    <input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@example.com" className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Phone Number (WhatsApp preferred)</label>
                    <input type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="+234 800 000 0000" className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" required />
                  </div>
                </div>
                <button
                  onClick={() => setStep(1)}
                  disabled={!contact.email || !contact.phone}
                  className="mt-6 w-full bg-[#1C0A2E] text-white py-4 rounded-full font-bold text-sm hover:bg-[#D63E8F] transition-colors disabled:opacity-40"
                >
                  Continue to Shipping
                </button>
              </div>
            )}

            {/* Step 1: Shipping */}
            {step === 1 && (
              <div className="bg-white rounded-2xl p-6">
                <h2 className="font-bold text-lg mb-5">Delivery Address</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">First Name</label>
                    <input type="text" value={shipping.firstName} onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })} className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Last Name</label>
                    <input type="text" value={shipping.lastName} onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })} className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Street Address</label>
                    <input type="text" value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">City</label>
                    <input type="text" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">State</label>
                    <select value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })} className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F] bg-white">
                      <option value="">Select state</option>
                      {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="mt-4 bg-[#FDF0F7] rounded-xl px-4 py-3 text-sm text-neutral-600">
                  📦 Estimated delivery: <strong>2–5 business days</strong>. Lagos & Abuja: <strong>1–2 days</strong>.
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(0)} className="flex-1 border border-neutral-200 py-3.5 rounded-full text-sm font-medium hover:border-neutral-400 transition-colors">
                    Back
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!shipping.firstName || !shipping.address || !shipping.state}
                    className="flex-1 bg-[#1C0A2E] text-white py-3.5 rounded-full font-bold text-sm hover:bg-[#D63E8F] transition-colors disabled:opacity-40"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="bg-white rounded-2xl p-6">
                <h2 className="font-bold text-lg mb-5">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { value: "card", label: "Debit / Credit Card", icon: "💳" },
                    { value: "transfer", label: "Bank Transfer", icon: "🏦" },
                    { value: "payondelivery", label: "Pay on Delivery (Lagos & Abuja only)", icon: "🚚" },
                    { value: "ussd", label: "USSD", icon: "📱" },
                  ].map((m) => (
                    <label key={m.value} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${payment.method === m.value ? "border-[#D63E8F] bg-[#FDF0F7]" : "border-neutral-100 hover:border-neutral-200"}`}>
                      <input type="radio" name="payment" value={m.value} checked={payment.method === m.value} onChange={() => setPayment({ method: m.value })} className="sr-only" />
                      <span className="text-xl">{m.icon}</span>
                      <span className="text-sm font-medium text-neutral-800">{m.label}</span>
                      {payment.method === m.value && <Check className="w-4 h-4 text-[#D63E8F] ml-auto" />}
                    </label>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="flex-1 border border-neutral-200 py-3.5 rounded-full text-sm font-medium hover:border-neutral-400 transition-colors">
                    Back
                  </button>
                  <button
                    onClick={handleOrder}
                    className="flex-1 bg-[#D63E8F] text-white py-3.5 rounded-full font-bold text-sm hover:bg-[#B5317A] transition-colors"
                  >
                    Place Order — {formatMoneyAmount(total)}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm gap-3">
                    <span className="text-neutral-700 flex-1 line-clamp-2">{item.productName} × {item.quantity}</span>
                    <span className="font-medium flex-shrink-0">{formatMoney({ amount: item.price.amount * item.quantity, currency: "NGN" })}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Subtotal</span>
                  <span>{formatMoney(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Delivery</span>
                  <span className={shippingFree ? "text-emerald-600" : ""}>{shippingFree ? "Free" : formatMoneyAmount(shippingCost)}</span>
                </div>
                <div className="flex justify-between font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-[#D63E8F] text-lg">{formatMoneyAmount(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

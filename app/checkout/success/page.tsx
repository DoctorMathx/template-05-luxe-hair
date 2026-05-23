import Link from "next/link";
import { CheckCircle, Package, MessageCircle } from "lucide-react";

export default function OrderSuccessPage() {
  const orderId = `LH${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="min-h-screen bg-[#FDF0F7] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        <div className="bg-white rounded-3xl shadow-sm p-10">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-500" />
          </div>

          <h1 className="font-bold text-2xl sm:text-3xl text-[#1C0A2E] mb-3">
            Order Confirmed! 🎉
          </h1>
          <p className="text-neutral-600 text-base mb-6 leading-relaxed">
            Thank you for shopping with LuxeHair! Your order has been received and is being processed. You&apos;ll receive a confirmation on WhatsApp shortly.
          </p>

          <div className="bg-[#FDF0F7] rounded-2xl p-5 mb-6 text-left space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Order ID</span>
              <span className="font-semibold text-[#1C0A2E]">#{orderId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Estimated Delivery</span>
              <span className="font-semibold text-[#1C0A2E]">2–5 Business Days</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Status</span>
              <span className="font-semibold text-emerald-600">✓ Processing</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#FDF0F7]">
              <Package className="w-6 h-6 text-[#D63E8F]" />
              <p className="text-xs text-neutral-600 text-center">Track your order via WhatsApp updates</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#FDF0F7]">
              <MessageCircle className="w-6 h-6 text-[#D63E8F]" />
              <p className="text-xs text-neutral-600 text-center">Need help? Chat us on WhatsApp</p>
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href="/"
              className="block w-full bg-[#1C0A2E] text-white py-4 rounded-full font-bold hover:bg-[#D63E8F] transition-colors text-sm"
            >
              Continue Shopping
            </Link>
            <Link
              href="/account"
              className="block w-full border border-neutral-200 py-3.5 rounded-full text-sm font-medium hover:border-[#D63E8F] hover:text-[#D63E8F] transition-colors"
            >
              View My Orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

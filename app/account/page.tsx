"use client";

import { useState } from "react";
import { User, Package, Heart, LogOut } from "lucide-react";
import Link from "next/link";
import { formatMoneyAmount } from "@/lib/utils";

const MOCK_ORDERS = [
  { id: "LH298341", date: "May 15, 2026", status: "Delivered", total: 185000, items: "Glueless Body Wave HD Lace 13×4 (18 inches)" },
  { id: "LH219087", date: "April 28, 2026", status: "Processing", total: 210000, items: "613 Blonde Body Wave Wig (20 inches)" },
  { id: "LH104562", date: "March 10, 2026", status: "Delivered", total: 95000, items: "Sleek Bob Straight 6×5 Wig (12 inches)" },
];

export default function AccountPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-[#FDF0F7] flex items-center justify-center px-4 py-16">
        <div className="bg-white rounded-3xl shadow-sm p-8 sm:p-10 max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="font-bold text-2xl text-[#1C0A2E]">{isSignup ? "Create Account" : "Welcome Back"}</h1>
            <p className="text-neutral-500 text-sm mt-1">{isSignup ? "Join LuxeHair and earn rewards" : "Sign in to your LuxeHair account"}</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setLoggedIn(true); }} className="space-y-4">
            {isSignup && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Full Name</label>
                <input type="text" required className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
            </div>
            <button type="submit" className="w-full bg-[#1C0A2E] text-white py-4 rounded-full font-bold text-sm hover:bg-[#D63E8F] transition-colors mt-2">
              {isSignup ? "Create Account" : "Sign In"}
            </button>
          </form>
          <p className="text-center text-sm text-neutral-500 mt-5">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
            {" "}
            <button onClick={() => setIsSignup(!isSignup)} className="text-[#D63E8F] font-medium hover:underline">
              {isSignup ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF0F7]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-bold text-2xl sm:text-3xl text-[#1C0A2E]">My Account</h1>
            <p className="text-neutral-500 text-sm mt-1">Welcome back, {email || "Hair Lover"}</p>
          </div>
          <button onClick={() => setLoggedIn(false)} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-red-500 transition-colors">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Package, label: "Orders", value: MOCK_ORDERS.length, sub: "Total orders" },
            { icon: Heart, label: "Wishlist", value: 0, sub: "Saved items" },
            { icon: User, label: "Points", value: "1,250 pts", sub: "LuxeHair rewards" },
          ].map(({ icon: Icon, label, value, sub }) => (
            <div key={label} className="bg-white rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#FDF0F7] rounded-xl flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#D63E8F]" />
              </div>
              <div>
                <p className="font-bold text-xl text-[#1C0A2E]">{value}</p>
                <p className="text-xs text-neutral-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6">
          <h2 className="font-bold text-lg mb-5">Recent Orders</h2>
          <div className="space-y-4">
            {MOCK_ORDERS.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-4 border-b border-neutral-50 last:border-0 gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <p className="font-semibold text-sm text-[#1C0A2E]">#{order.id}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${order.status === "Delivered" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 line-clamp-1">{order.items}</p>
                  <p className="text-xs text-neutral-400 mt-0.5">{order.date}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-[#D63E8F]">{formatMoneyAmount(order.total)}</p>
                  <Link href="#" className="text-xs text-[#D63E8F] hover:underline">View Details</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

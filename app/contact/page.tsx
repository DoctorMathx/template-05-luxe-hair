"use client";

import { useState } from "react";
import { MessageCircle, Mail, Phone, MapPin, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-3">Get in Touch</p>
          <h1 className="font-bold text-3xl sm:text-4xl text-[#1C0A2E]">Contact Us</h1>
          <p className="text-neutral-500 mt-3">We&apos;re here for you — Mon–Sat, 9am to 8pm WAT</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-[#FDF0F7] rounded-3xl p-8">
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-[#1C0A2E] mb-2">Message Sent!</h3>
                <p className="text-neutral-600 text-sm">We&apos;ll get back to you within 24 hours. For urgent enquiries, please WhatsApp us.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="space-y-4"
              >
                <h2 className="font-bold text-xl text-[#1C0A2E] mb-5">Send a Message</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">First Name</label>
                    <input type="text" required className="w-full border border-neutral-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Last Name</label>
                    <input type="text" required className="w-full border border-neutral-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Email</label>
                  <input type="email" required className="w-full border border-neutral-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Subject</label>
                  <select required className="w-full border border-neutral-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F]">
                    <option value="">Select a topic</option>
                    <option>Order Enquiry</option>
                    <option>Product Question</option>
                    <option>Return / Exchange</option>
                    <option>Wholesale</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1.5">Message</label>
                  <textarea required rows={4} className="w-full border border-neutral-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D63E8F] resize-none" />
                </div>
                <button type="submit" className="w-full bg-[#1C0A2E] text-white py-4 rounded-full font-bold text-sm hover:bg-[#D63E8F] transition-colors">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            <div className="bg-[#1C0A2E] rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-[#D63E8F]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-6 h-6 text-[#D63E8F]" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">WhatsApp (Fastest)</h3>
                <p className="text-neutral-400 text-sm mb-2">Replies within minutes during business hours</p>
                <a href="https://wa.me/2348000000000" className="text-[#D63E8F] font-medium text-sm hover:underline">+234 800 000 0000</a>
              </div>
            </div>
            <div className="bg-[#FDF0F7] rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-[#D63E8F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-[#D63E8F]" />
              </div>
              <div>
                <h3 className="font-bold text-[#1C0A2E] mb-1">Email</h3>
                <p className="text-neutral-500 text-sm mb-2">We respond within 24 hours</p>
                <a href="mailto:hello@luxehair.ng" className="text-[#D63E8F] font-medium text-sm hover:underline">hello@luxehair.ng</a>
              </div>
            </div>
            <div className="bg-[#FDF0F7] rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-[#D63E8F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-[#D63E8F]" />
              </div>
              <div>
                <h3 className="font-bold text-[#1C0A2E] mb-1">Phone</h3>
                <p className="text-neutral-500 text-sm mb-2">Mon–Sat, 9am–8pm WAT</p>
                <a href="tel:+2348000000000" className="text-[#D63E8F] font-medium text-sm hover:underline">+234 800 000 0000</a>
              </div>
            </div>
            <div className="bg-[#FDF0F7] rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-[#D63E8F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#D63E8F]" />
              </div>
              <div>
                <h3 className="font-bold text-[#1C0A2E] mb-1">Office</h3>
                <p className="text-neutral-500 text-sm">Lagos, Nigeria<br />Online orders only — no walk-ins</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

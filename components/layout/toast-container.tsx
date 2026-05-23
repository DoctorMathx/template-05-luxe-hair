"use client";

import { useToast } from "@/lib/toast-context";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 bg-white shadow-xl border border-neutral-100 rounded-2xl px-4 py-3.5 animate-in slide-in-from-bottom-5 fade-in duration-300"
        >
          {toast.type === "success" && <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />}
          {toast.type === "error" && <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />}
          {toast.type === "info" && <Info className="w-5 h-5 text-[#D63E8F] flex-shrink-0 mt-0.5" />}
          <p className="flex-1 text-sm text-neutral-800 font-medium">{toast.message}</p>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-neutral-400 hover:text-neutral-600 transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

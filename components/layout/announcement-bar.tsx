"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { announcementMessages } from "@/mock/navigation";

export function AnnouncementBar() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % announcementMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="text-white text-xs sm:text-sm py-2.5 px-4 relative overflow-hidden" style={{background: "linear-gradient(90deg, #1C0A2E, #6B1577, #1C0A2E)"}}>
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
        <p className="text-center font-medium tracking-wide transition-all duration-500">
          {announcementMessages[current]}
        </p>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
          aria-label="Dismiss announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

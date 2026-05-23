"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { navItems } from "@/mock/navigation";
import type { NavItem } from "@/lib/types";
import { useRouter } from "next/navigation";

export function SiteHeader() {
  const { itemCount, openCart } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-neutral-700 hover:text-[#D63E8F] transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="font-black text-xl sm:text-2xl tracking-tight hover:opacity-80 transition-opacity"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D63E8F] to-[#9B27C4]">LUXE</span><span className="text-[#1C0A2E]">HAIR</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavItemComponent
                key={item.label}
                item={item}
                open={openDropdown === item.label}
                onOpen={(label) => setOpenDropdown(label)}
                onClose={() => setOpenDropdown(null)}
              />
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-neutral-700 hover:text-[#D63E8F] transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/wishlist"
              className="relative p-2 text-neutral-700 hover:text-[#D63E8F] transition-colors"
              aria-label={`Wishlist (${wishlistCount})`}
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#D63E8F] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              onClick={openCart}
              className="relative p-2 text-neutral-700 hover:text-[#D63E8F] transition-colors"
              aria-label={`Cart (${itemCount})`}
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#D63E8F] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div className="border-t border-neutral-100 bg-white px-4 py-3">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for wigs, textures, lengths..."
              className="flex-1 border border-neutral-200 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:border-[#D63E8F] transition-colors"
              autoFocus
            />
            <button
              type="submit"
              className="bg-[#1C0A2E] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#D63E8F] transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-white overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b">
              <Link
                href="/"
                className="font-black text-xl"
                onClick={() => setMobileOpen(false)}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D63E8F] to-[#9B27C4]">LUXE</span><span className="text-[#1C0A2E]">HAIR</span>
              </Link>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-5 space-y-1">
              {navItems.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  onClose={() => setMobileOpen(false)}
                />
              ))}
              <div className="pt-4 border-t mt-4 space-y-2">
                <Link
                  href="/account"
                  className="block py-2 text-sm text-neutral-600 hover:text-[#D63E8F]"
                  onClick={() => setMobileOpen(false)}
                >
                  My Account
                </Link>
                <Link
                  href="/wishlist"
                  className="block py-2 text-sm text-neutral-600 hover:text-[#D63E8F]"
                  onClick={() => setMobileOpen(false)}
                >
                  Wishlist
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

function NavItemComponent({
  item,
  open,
  onOpen,
  onClose,
}: {
  item: NavItem;
  open: boolean;
  onOpen: (label: string) => void;
  onClose: () => void;
}) {
  if (!item.children) {
    return (
      <Link
        href={item.href ?? "#"}
        className="px-3 py-2 text-sm font-medium text-neutral-700 hover:text-[#D63E8F] transition-colors"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => onOpen(item.label)}
      onMouseLeave={onClose}
    >
      <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-neutral-700 hover:text-[#D63E8F] transition-colors">
        {item.label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute top-full left-0 bg-white border border-neutral-100 shadow-xl rounded-xl py-2 min-w-[200px] z-50">
          {item.children.map((child) => (
            <Link
              key={child.label}
              href={child.href ?? "#"}
              className="block px-5 py-2.5 text-sm text-neutral-700 hover:bg-[#FDF0F7] hover:text-[#D63E8F] transition-colors"
              onClick={onClose}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileNavItem({ item, onClose }: { item: NavItem; onClose: () => void }) {
  const [expanded, setExpanded] = useState(false);

  if (!item.children) {
    return (
      <Link
        href={item.href ?? "#"}
        className="block py-2.5 text-sm font-medium text-neutral-800 hover:text-[#D63E8F]"
        onClick={onClose}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between w-full py-2.5 text-sm font-medium text-neutral-800"
      >
        {item.label}
        <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>
      {expanded && (
        <div className="pl-4 pb-1 space-y-0.5">
          {item.children.map((child) => (
            <Link
              key={child.label}
              href={child.href ?? "#"}
              className="block py-2 text-sm text-neutral-600 hover:text-[#D63E8F]"
              onClick={onClose}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

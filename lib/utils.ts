import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Money } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(money: Money): string {
  return `₦${money.amount.toLocaleString("en-NG")}`;
}

export function formatMoneyAmount(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function variantLabel(variant: {
  length?: string;
  density?: string;
  laceType?: string;
  color?: string;
}): string {
  const parts = [variant.length, variant.density, variant.laceType, variant.color].filter(Boolean);
  return parts.join(" / ");
}

import { HeroSection } from "@/components/home/hero-section";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedProducts } from "@/components/home/featured-products";
import { PromoBanner } from "@/components/home/promo-banner";
import { FlashSaleSection } from "@/components/home/flash-sale-section";
import { NewArrivalsSection } from "@/components/home/new-arrivals-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { BlogPreview } from "@/components/home/blog-preview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <FeaturedProducts />
      <PromoBanner />
      <FlashSaleSection />
      <NewArrivalsSection />
      <TestimonialsSection />
      <BlogPreview />
    </>
  );
}

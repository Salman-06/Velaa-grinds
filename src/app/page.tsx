import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero-section';
import { FeaturedProductsSection } from '@/components/sections/featured-products-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { AboutSection } from '@/components/sections/about-section';
import { GallerySection } from '@/components/sections/gallery-section';
import { BlogSection } from '@/components/sections/blog-section';
import { Chatbot } from '@/components/chatbot';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <FeaturedProductsSection />
        <AboutSection />
        <TestimonialsSection />
        <GallerySection />
        <BlogSection />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

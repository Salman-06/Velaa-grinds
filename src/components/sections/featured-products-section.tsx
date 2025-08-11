import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/data';

export function FeaturedProductsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Featured Products</h2>
          <p className="mt-4 text-lg text-muted-foreground">Discover the quality and reliability of Velaa Grinds.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Chatbot } from '@/components/chatbot';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProductsPage() {
    const washingMachines = products.filter(p => p.category === 'Washing Machine');
    const wetGrinders = products.filter(p => p.category === 'Wet Grinder');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="bg-primary/5 py-12">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center">Our Products</h1>
                <p className="mt-4 text-lg text-muted-foreground text-center">High-quality appliances engineered for performance and durability.</p>
            </div>
        </section>
        <section className="py-16">
            <div className="container mx-auto px-4">
            <Tabs defaultValue="all" className="w-full">
                <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-12">
                <TabsTrigger value="all">All Products</TabsTrigger>
                <TabsTrigger value="washing-machines">Portable Washing Machines</TabsTrigger>
                <TabsTrigger value="wet-grinders">Wet Grinders</TabsTrigger>
                </TabsList>
                <TabsContent value="all">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </TabsContent>
                <TabsContent value="washing-machines">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {washingMachines.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </TabsContent>
                <TabsContent value="wet-grinders">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {wetGrinders.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
            </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

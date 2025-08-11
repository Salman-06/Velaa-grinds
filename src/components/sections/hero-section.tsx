import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="relative bg-primary/10 py-20 md:py-32">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold text-primary tracking-tight">
            Quality & Tradition in Every Grind
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Since 1983, Velaa Grinds has been a trusted manufacturer of high-performance washing machines and wet grinders, built to last.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg">
              <Link href="/products">Explore Products</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Sales</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-64 md:h-96">
          <Image
            src="https://placehold.co/600x400.png"
            alt="Velaa Grinds Products"
            fill
            className="object-contain rounded-lg"
            data-ai-hint="washing machine grinder"
          />
        </div>
      </div>
    </section>
  );
}

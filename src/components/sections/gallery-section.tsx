import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { galleryImages } from '@/lib/data';

export function GallerySection() {
  return (
    <section className="bg-primary/5 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Velaa in Action</h2>
          <p className="mt-4 text-lg text-muted-foreground">See how our products fit perfectly into homes like yours.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.slice(0, 4).map((image) => (
            <div key={image.id} className="relative aspect-square overflow-hidden rounded-lg group">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={image.aiHint}
              />
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
                <Link href="/gallery">
                    View Full Gallery <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}

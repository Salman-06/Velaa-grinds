import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Chatbot } from '@/components/chatbot';
import { galleryImages } from '@/lib/data';
import Image from 'next/image';
import { Card } from '@/components/ui/card';

export default function GalleryPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                <section className="bg-primary/5 py-12">
                    <div className="container mx-auto px-4">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center">Our Gallery</h1>
                        <p className="mt-4 text-lg text-muted-foreground text-center">A glimpse into the world of Velaa Grinds.</p>
                    </div>
                </section>
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {galleryImages.map((image) => (
                                <Card key={image.id} className="overflow-hidden group">
                                    <div className="relative aspect-square">
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        data-ai-hint={image.aiHint}
                                    />
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <Chatbot />
        </div>
    );
}

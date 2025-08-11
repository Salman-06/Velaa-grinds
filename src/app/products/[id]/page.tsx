import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Chatbot } from '@/components/chatbot';
import { products } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

export async function generateStaticParams() {
    return products.map(product => ({ id: product.id }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    const product = products.find(p => p.id === params.id);

    if (!product) {
        notFound();
    }

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-start">
                        <div className="sticky top-24">
                            <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
                                <Image 
                                    src={product.imageUrl}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={product.category === 'Washing Machine' ? 'washing machine' : 'wet grinder'}
                                />
                                {product.badge && <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">{product.badge}</Badge>}
                            </div>
                        </div>
                        <div className="space-y-6">
                            <Badge variant="outline">{product.category}</Badge>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{product.name}</h1>
                            <p className="text-lg text-muted-foreground">{product.description}</p>
                            
                            {product.price && <p className="text-3xl font-bold text-primary">₹{product.price.toLocaleString('en-IN')}</p>}

                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold">Key Features</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-500" /> High-performance motor</li>
                                    <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-500" /> Durable stainless steel components</li>
                                    <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-500" /> Energy efficient design</li>
                                    <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-500" /> Easy to clean and maintain</li>
                                </ul>
                            </div>
                            
                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold">Specifications</h3>
                                <Card>
                                    <Table>
                                        <TableBody>
                                            {product.specifications.map(spec => (
                                                <TableRow key={spec.key}>
                                                    <TableCell className="font-medium">{spec.key}</TableCell>
                                                    <TableCell>{spec.value}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </Card>
                            </div>

                            <Button size="lg" asChild className="w-full md:w-auto">
                                <Link href="/contact">Enquire Now</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
            <Chatbot />
        </div>
    )
}

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Chatbot } from '@/components/chatbot';
import { Award, Eye, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                <section className="bg-primary/5 py-12">
                    <div className="container mx-auto px-4">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center">About Velaa Grinds</h1>
                        <p className="mt-4 text-lg text-muted-foreground text-center">Four decades of engineering excellence and customer trust.</p>
                    </div>
                </section>

                <section className="py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <h2 className="text-3xl font-bold tracking-tight">Our Story</h2>
                                <p className="text-muted-foreground">
                                    Since our establishment in 1983, Velaa Grinds has been at the forefront of the home appliance industry. We began with a simple mission: to create robust, reliable, and high-performance wet grinders and washing machines that make life easier for households across India.
                                </p>
                                <p className="text-muted-foreground">
                                    Over the past 40 years, we have grown from a small manufacturing unit into a trusted brand, known for our commitment to quality and innovation. Our journey is a testament to our relentless pursuit of excellence and our deep understanding of the needs of our customers.
                                </p>
                            </div>
                            <div>
                                <Image
                                    src="https://images.unsplash.com/photo-1469289759076-d1484757abc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNHx8aW5kdXN0cnl8ZW58MHx8fHwxNzU0OTAzMjU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                                    alt="Velaa Grinds factory timeline"
                                    width={600}
                                    height={400}
                                    className="rounded-lg shadow-lg"
                                    data-ai-hint="factory building"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-muted py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why Choose Us?</h2>
                            <p className="mt-4 text-lg text-muted-foreground">The pillars of our promise to you.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <Card className="text-center">
                                <CardContent className="p-6">
                                    <Award className="mx-auto h-12 w-12 text-primary mb-4" />
                                    <h3 className="text-xl font-bold mb-2">40+ Years of Experience</h3>
                                    <p className="text-muted-foreground">Decades of expertise and continuous improvement in every product we build.</p>
                                </CardContent>
                            </Card>
                             <Card className="text-center">
                                <CardContent className="p-6">
                                    <ShieldCheck className="mx-auto h-12 w-12 text-primary mb-4" />
                                    <h3 className="text-xl font-bold mb-2">Uncompromising Quality</h3>
                                    <p className="text-muted-foreground">We use only the finest materials and rigorous testing to ensure durability.</p>
                                </CardContent>
                            </Card>
                             <Card className="text-center">
                                <CardContent className="p-6">
                                    <Zap className="mx-auto h-12 w-12 text-primary mb-4" />
                                    <h3 className="text-xl font-bold mb-2">Innovative Technology</h3>
                                    <p className="text-muted-foreground">Constantly evolving our designs for better performance and energy efficiency.</p>
                                </CardContent>
                            </Card>
                             <Card className="text-center">
                                <CardContent className="p-6">
                                    <Eye className="mx-auto h-12 w-12 text-primary mb-4" />
                                    <h3 className="text-xl font-bold mb-2">Customer Focus</h3>
                                    <p className="text-muted-foreground">Your satisfaction is our priority, from product design to after-sales service.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                <section className="py-16 md:py-24">
                     <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-8">
                            <Card className="bg-primary/5">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-primary">Our Mission</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">To engineer and manufacture high-quality, durable, and affordable home appliances that enhance the lives of our customers and build lasting trust through exceptional performance and service.</p>
                                </CardContent>
                            </Card>
                            <Card className="bg-primary/5">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-primary">Our Vision</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">To be India's most loved and trusted home appliance brand, recognized for our unwavering commitment to quality, innovation, and customer-centric values, while expanding our reach globally.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <Chatbot />
        </div>
    );
}

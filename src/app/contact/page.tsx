import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Chatbot } from '@/components/chatbot';
import { ContactForm } from '@/components/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                <section className="bg-primary/5 py-12">
                    <div className="container mx-auto px-4">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center">Contact Us</h1>
                        <p className="mt-4 text-lg text-muted-foreground text-center">We're here to help. Reach out to us with your questions or inquiries.</p>
                    </div>
                </section>
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-12 items-start">
                            <div className="space-y-8">
                                <h2 className="text-3xl font-bold">Get in Touch</h2>
                                <p className="text-muted-foreground">
                                    Whether you have a question about our products, need assistance, or want to become a dealer, we are ready to answer all your questions.
                                </p>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full"><MapPin className="h-6 w-6 text-primary" /></div>
                                        <div>
                                            <h3 className="font-semibold">Our Address</h3>
                                            <p className="text-muted-foreground">123 Industrial Estate, Coimbatore, Tamil Nadu, India</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full"><Mail className="h-6 w-6 text-primary" /></div>
                                        <div>
                                            <h3 className="font-semibold">Email Us</h3>
                                            <a href="mailto:sales@velaagrinds.com" className="text-muted-foreground hover:text-primary">sales@velaagrinds.com</a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full"><Phone className="h-6 w-6 text-primary" /></div>
                                        <div>
                                            <h3 className="font-semibold">Call Us</h3>
                                            <a href="tel:+911234567890" className="text-muted-foreground hover:text-primary">+91 1234 567 890</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <Chatbot />
        </div>
    );
}

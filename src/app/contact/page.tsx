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
                                            <p className="text-muted-foreground">138-C, Lenin Street Senthottam, Vilankurichi<br />Coimbatore - 641035, Tamil Nadu, India</p>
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
                                            <a href="tel:8043890768" className="text-muted-foreground hover:text-primary">8043890768</a>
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
                <section className="py-16 bg-muted">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-8">Find Us On The Map</h2>
                        <div className="aspect-video w-full">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.632481350811!2d77.0168923758368!3d11.065840254254823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85816b88523a9%3A0x62846a43831b31e1!2sSenthottam%2C%20Vilankurichi%2C%20Coimbatore%2C%20Tamil%20Nadu%20641035%2C%20India!5e0!3m2!1sen!2sus!4v1754904571217!5m2!1sen!2sus"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="rounded-lg shadow-lg"
                            ></iframe>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <Chatbot />
        </div>
    );
}
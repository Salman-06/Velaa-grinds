import Link from 'next/link';
import { WashingMachine, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary/5 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <WashingMachine className="h-8 w-8 text-primary" />
              <span className="font-headline text-xl font-bold text-primary">Velaa Grinds</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Manufacturer of Washing Machine, Wet Grinder etc. since 1983.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/products" className="text-sm text-muted-foreground hover:text-primary">Products</Link></li>
              <li><Link href="/gallery" className="text-sm text-muted-foreground hover:text-primary">Gallery</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Our Products</h3>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-sm text-muted-foreground hover:text-primary">Washing Machines</Link></li>
              <li><Link href="/products" className="text-sm text-muted-foreground hover:text-primary">Wet Grinders</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Contact Us</h3>
            <address className="not-italic text-sm text-muted-foreground space-y-2">
              <p>138-C, Lenin Street Senthottam, Vilankurichi<br />Coimbatore - 641035, Tamil Nadu, India</p>
              <p>Email: <a href="mailto:sales@velaagrinds.com" className="hover:text-primary">sales@velaagrinds.com</a></p>
              <p>Phone: <a href="tel:8043890768" className="hover:text-primary">8043890768</a></p>
            </address>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Velaa Digital Grinds. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
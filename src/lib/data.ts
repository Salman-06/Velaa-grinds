import type { Product, Testimonial, GalleryImage } from '@/types';

export const products: Product[] = [
  {
    id: 'vela-aqua-pro',
    name: 'White Portable Washing Machine',
    description: 'Washer only White Portable Washing Machine, Capacity: 9 kg',
    imageUrl: '/mini washing machine.webp',
    badge: 'Best Seller',
    category: 'Washing Machine',
    price: 4570,
    specifications: [
        { key: 'Capacity', value: '7.5kg' },
        { key: 'Type', value: 'Top Load, Fully Automatic' },
        { key: 'Energy Rating', value: '5 Star' },
        { key: 'Wash Programs', value: '12' },
        { key: 'Motor Warranty', value: '10 Years' },
    ],
  },
  {
    id: 'grind-master-2l',
    name: 'Table Top Wet Grinder, 2.5 L',
    description: 'Powerful and durable 2.5-litre tabletop wet grinder with tilting feature for easy batter removal.',
    imageUrl: '/table top.webp',
    category: 'Wet Grinder',
    price: 3500,
    specifications: [
        { key: 'Capacity', value: '2 Litres' },
        { key: 'Type', value: 'Table Top, Tilting' },
        { key: 'Motor', value: '150W Heavy Duty' },
        { key: 'Drum Material', value: 'Stainless Steel' },
        { key: 'Warranty', value: '5 Years' },
    ],
  },
  {
    id: 'power-wash-10kg',
    name: 'Table Top Wet Grinder, 2 L',
    description: 'Table Top Wet Grinder, 2 L.',
    imageUrl: '/domestic table top.webp',
    badge: 'New Arrival',
    category: 'Washing Machine',
    price: 3500,
    specifications: [
        { key: 'Capacity', value: '10kg' },
        { key: 'Type', value: 'Semi-Automatic' },
        { key: 'Special Feature', value: 'Tough Stain Removal' },
        { key: 'Body Material', value: 'Rust-proof Polypropylene' },
        { key: 'Warranty', value: '2 Years on Product, 5 Years on Motor' },
    ],
  },
   {
    id: 'compact-grind-1-25l',
    name: 'CompactGrind 1.25L Wet Grinder',
    description: 'A compact and stylish wet grinder, perfect for small families. Its 1.25-litre capacity is ideal for daily use without occupying much space.',
    imageUrl: '/2-litres-table-top-wet-grinder.webp',
    category: 'Wet Grinder',
    price: 3250,
    specifications: [
        { key: 'Capacity', value: '1.25 Litres' },
        { key: 'Type', value: 'Table Top' },
        { key: 'Motor', value: '90W' },
        { key: 'Color', value: 'Maroon' },
        { key: 'Warranty', value: '5 Years' },
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Priya Sharma',
    location: 'Chennai, TN',
    quote: 'The Velaa Grinds wet grinder is a game changer for my kitchen. The batter is so smooth, and it\'s incredibly easy to clean. Highly recommended!',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
  {
    name: 'Ankit Patel',
    location: 'Ahmedabad, GJ',
    quote: 'I bought the Aqua Pro washing machine a year ago, and it works flawlessly. It saves so much water and electricity. A truly 5-star product!',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
  {
    name: 'Sunita Menon',
    location: 'Kochi, KL',
    quote: 'As a family of six, the 10kg PowerWash machine has been a lifesaver. It handles large loads effortlessly. The build quality is excellent.',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
   {
    name: 'Rajesh Kumar',
    location: 'Bengaluru, KA',
    quote: 'I\'ve been using Velaa products since my childhood. The quality and durability are unmatched. Their customer service is also very responsive.',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
];

export const galleryImages: GalleryImage[] = [
  { id: '1', src: '/table top.webp', alt: 'Modern kitchen with a wet grinder', aiHint: 'modern kitchen' },
  { id: '2', src: '/mini washing machine.webp', alt: 'Utility room with a washing machine', aiHint: 'laundry room' },
  { id: '3', src: '/domestic table top.webp', alt: 'Happy family using Velaa products', aiHint: 'happy family kitchen' },
  { id: '4', src: '/2-litres-table-top-wet-grinder.webp', alt: 'Close-up of a wet grinder in action', aiHint: 'grinding batter' },
  { id: '5', src: '/portable 1.webp', alt: 'Velaa washing machine next to a window', aiHint: 'washing machine natural light' },
  { id: '6', src: '/portable 2.webp', alt: 'Dosa batter being poured from a wet grinder', aiHint: 'dosa batter' },
  { id: '7', src: '/wet 1.webp', alt: 'Person loading clothes into a washing machine', aiHint: 'loading laundry' },
  { id: '8', src: '/wet 3.webp', alt: 'Velaa Grinds product display in a store', aiHint: 'product display store' },
];

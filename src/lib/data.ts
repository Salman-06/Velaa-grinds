import type { Product, Testimonial, GalleryImage, BlogPost } from '@/types';

export const products: Product[] = [
  {
    id: 'vela-aqua-pro',
    name: 'Velaa Aqua Pro Washing Machine',
    description: 'A fully automatic top-load washing machine with a 7.5kg capacity, 5-star energy rating, and multiple wash programs for all fabric types. Its powerful motor ensures a deep clean while being gentle on your clothes.',
    imageUrl: 'https://placehold.co/600x600.png',
    badge: 'Best Seller',
    category: 'Washing Machine',
    price: 15999,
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
    name: 'GrindMaster 2L Wet Grinder',
    description: 'Powerful and durable 2-litre tabletop wet grinder with tilting feature for easy batter removal. Perfect for idli, dosa, and vada batter. Made with high-quality stainless steel drum and stone rollers.',
    imageUrl: 'https://placehold.co/600x600.png',
    category: 'Wet Grinder',
    price: 7499,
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
    name: 'PowerWash 10kg Washing Machine',
    description: 'Heavy-duty semi-automatic washing machine with 10kg capacity, designed for large families and tough stains. Features a powerful pulsator and a dedicated dryer.',
    imageUrl: 'https://placehold.co/600x600.png',
    badge: 'New Arrival',
    category: 'Washing Machine',
    price: 12499,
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
    imageUrl: 'https://placehold.co/600x600.png',
    category: 'Wet Grinder',
    price: 5999,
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
  { id: '1', src: 'https://placehold.co/600x400.png', alt: 'Modern kitchen with a wet grinder', aiHint: 'modern kitchen' },
  { id: '2', src: 'https://placehold.co/600x400.png', alt: 'Utility room with a washing machine', aiHint: 'laundry room' },
  { id: '3', src: 'https://placehold.co/600x400.png', alt: 'Happy family using Velaa products', aiHint: 'happy family kitchen' },
  { id: '4', src: 'https://placehold.co/600x400.png', alt: 'Close-up of a wet grinder in action', aiHint: 'grinding batter' },
  { id: '5', src: 'https://placehold.co/600x400.png', alt: 'Velaa washing machine next to a window', aiHint: 'washing machine natural light' },
  { id: '6', src: 'https://placehold.co/600x400.png', alt: 'Dosa batter being poured from a wet grinder', aiHint: 'dosa batter' },
  { id: '7', src: 'https://placehold.co/600x400.png', alt: 'Person loading clothes into a washing machine', aiHint: 'loading laundry' },
  { id: '8', src: 'https://placehold.co/600x400.png', alt: 'Velaa Grinds product display in a store', aiHint: 'product display store' },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'choosing-the-right-wet-grinder',
    title: 'Choosing the Right Wet Grinder: A Comprehensive Guide',
    excerpt: 'Confused about which wet grinder to buy? This guide covers capacity, motor power, and features to help you make an informed decision.',
    imageUrl: 'https://placehold.co/400x225.png',
    author: 'Velaa Experts',
    date: 'July 15, 2024',
  },
  {
    slug: 'maintaining-your-washing-machine',
    title: 'Top 5 Tips for Maintaining Your Washing Machine',
    excerpt: 'Extend the life of your washing machine and keep it running efficiently with these simple maintenance tips from our experts.',
    imageUrl: 'https://placehold.co/400x225.png',
    author: 'Velaa Experts',
    date: 'July 01, 2024',
  },
  {
    slug: 'energy-efficient-appliances',
    title: 'How Energy-Efficient Appliances Can Save You Money',
    excerpt: 'Learn how switching to 5-star rated appliances like our Velaa Aqua Pro can significantly reduce your electricity bills.',
    imageUrl: 'https://placehold.co/400x225.png',
    author: 'Velaa Experts',
    date: 'June 20, 2024',
  },
   {
    slug: 'perfect-idli-dosa-batter',
    title: 'The Secret to Perfect Idli and Dosa Batter',
    excerpt: 'Unlock the secrets to making soft idlis and crispy dosas every time with your Velaa wet grinder. We share the perfect recipe and tips.',
    imageUrl: 'https://placehold.co/400x225.png',
    author: 'Velaa Experts',
    date: 'June 10, 2024',
  },
];

export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price?: number;
  badge?: string;
  category: 'Washing Machine' | 'Wet Grinder';
  specifications: { key: string; value: string }[];
}

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  avatarUrl: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  aiHint: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  date: string;
}

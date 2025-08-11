import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import type { BlogPost } from '@/types';

export function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg h-full flex flex-col">
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
        <CardHeader className="p-0">
          <div className="relative aspect-video">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              data-ai-hint="home appliance article"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex flex-col flex-grow">
          <CardTitle className="text-lg font-headline mb-2 line-clamp-2">{post.title}</CardTitle>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-grow">{post.excerpt}</p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{post.date}</span>
            <span>By {post.author}</span>
          </div>
          <div className="flex items-center text-primary font-semibold text-sm mt-4">
            Read More <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}

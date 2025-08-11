import { BlogPostCard } from '@/components/blog-post-card';
import { blogPosts } from '@/lib/data';

export function BlogSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">From Our Blog</h2>
          <p className="mt-4 text-lg text-muted-foreground">Tips, guides, and news from the Velaa Grinds team.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(0, 3).map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

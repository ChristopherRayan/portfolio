import type { Metadata } from 'next';
import Link from 'next/link';
import { PostCard, SectionHeader } from '@/components/public/ui';
import { getPublicPosts } from '@/lib/public-data';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Articles on web development, security and lessons from building projects.',
};

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [{ category }, posts] = await Promise.all([searchParams, getPublicPosts()]);
  const categories = [...new Set(posts.map(post => post.category).filter((item): item is string => !!item))];
  const active = category && categories.includes(category) ? category : null;
  const shown = active ? posts.filter(post => post.category === active) : posts;
  const filterClass = (selected: boolean) => cn(
    'rounded-full border px-4 py-1.5 text-sm transition-colors',
    selected ? 'border-foreground bg-foreground text-background' : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground',
  );

  return (
    <div className="container pb-24 pt-14 md:pt-20">
      <SectionHeader as="h1" eyebrow="Writing" title="Articles" description="Notes on web development, security, and what I learn while building." />
      {categories.length > 1 && (
        <nav aria-label="Filter articles by category" className="-mt-2 mb-12 flex flex-wrap gap-2">
          <Link href="/blog" scroll={false} aria-current={!active ? 'page' : undefined} className={filterClass(!active)}>All</Link>
          {categories.map(item => (
            <Link key={item} href={`/blog?category=${encodeURIComponent(item)}`} scroll={false} aria-current={active === item ? 'page' : undefined} className={filterClass(active === item)}>{item}</Link>
          ))}
        </nav>
      )}
      {shown.length ? (
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {shown.map(post => <PostCard key={post.slug} post={post} />)}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-border px-6 py-16 text-center">
          <h2 className="text-xl font-semibold">No articles yet</h2>
          <p className="mt-3 text-muted-foreground">Articles will appear here once they’re published.</p>
        </div>
      )}
    </div>
  );
}

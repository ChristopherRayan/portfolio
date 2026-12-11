import type { Metadata } from 'next';
import { MediaFrame } from '@/components/public/MediaFrame';
import { site } from '@/lib/site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ArticleBody, ShareActions } from '@/components/public/ArticleBody';
import { PostCard } from '@/components/public/ui';
import { getPublicPost, getRelatedPosts, getPublicPosts } from '@/lib/public-data';

// Pre-render every page at build time.
export async function generateStaticParams() {
  return (await getPublicPosts()).map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicPost(slug);
  if (!post) return { title: 'Article not found' };
  const images = post.coverImage ? [{ url: post.coverImage }] : undefined;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: 'article', images, publishedTime: post.date || undefined },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images: images?.map(image => image.url) },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublicPost(slug);
  if (!post) notFound();
  const related = await getRelatedPosts(post);
  const words = (post.content || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));

  return (
    <article className="pb-24">
      <div className="container pt-10 md:pt-14">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />All articles
        </Link>
        <header className="mt-8 max-w-5xl">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            <span className="text-primary">{post.category}</span>
            {post.date && <time dateTime={post.date}>{format(new Date(post.date), 'MMMM d, yyyy')}</time>}
            <span>{minutes} min read</span>
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.01em]">{post.title}</h1>
          {post.excerpt && <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>}
        </header>
      </div>

      {post.coverImage && (
        <div className="container mt-10">
          <MediaFrame src={post.coverImage} preload zoom={false} sizes="100vw" className="aspect-[16/9] rounded-lg border border-border shadow-card xl:aspect-[21/9]" />
        </div>
      )}

      <div className="container mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 2xl:gap-24">
        <div className="min-w-0">
        <ArticleBody html={post.content || ''} />
        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          {!!post.tags?.length && (
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map(tag => <li key={tag} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">{tag}</li>)}
            </ul>
          )}
          <ShareActions title={post.title} />
        </footer>
        </div>
        <aside className="h-fit space-y-4 rounded-lg border border-border bg-card shadow-card p-6 lg:sticky lg:top-24">
          <p className="eyebrow">About the author</p>
          <p className="font-semibold">{site.name}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{site.role} in Malawi, building AI-powered learning tools and modern web applications.</p>
          <Link href="/contact" className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary">Get in touch <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
        </aside>
      </div>

      {related.length > 0 && (
        <aside className="container mt-24" aria-labelledby="related-heading">
          <h2 id="related-heading" className="eyebrow mb-2">Keep reading</h2>
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {related.map(item => <PostCard key={item.slug} post={item} />)}
          </div>
        </aside>
      )}
    </article>
  );
}

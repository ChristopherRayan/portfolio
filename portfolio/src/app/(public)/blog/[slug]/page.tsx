import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft } from 'lucide-react';
import { ArticleBody, ShareActions } from '@/components/public/ArticleBody';
import { PostCard } from '@/components/public/ui';
import { getPublicPost, getRelatedPosts } from '@/lib/public-data';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicPost(slug);
  if (!post) return { title: 'Article not found' };
  const images = post.coverImage ? [{ url: post.coverImage }] : undefined;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: 'article', images, publishedTime: post.createdAt ? new Date(post.createdAt).toISOString() : undefined },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images: images?.map(image => image.url) },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublicPost(slug);
  if (!post) notFound();
  const related = await getRelatedPosts(post);
  const words = post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));

  return (
    <article className="pb-24">
      <div className="container max-w-3xl pt-10 md:pt-14">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />All articles
        </Link>
        <header className="mt-10">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <span className="text-primary">{post.category}</span>
            {post.createdAt && <time dateTime={new Date(post.createdAt).toISOString()}>{format(new Date(post.createdAt), 'MMMM d, yyyy')}</time>}
            <span>{minutes} min read</span>
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{post.title}</h1>
          {post.excerpt && <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>}
        </header>
      </div>

      {post.coverImage && (
        <div className="container mt-10 max-w-4xl">
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-border bg-muted">
            <Image src={post.coverImage} alt="" fill preload sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
          </div>
        </div>
      )}

      <div className="container mt-12 max-w-3xl">
        <ArticleBody html={post.content} />
        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          {!!post.tags?.length && (
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map(tag => <li key={tag} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">{tag}</li>)}
            </ul>
          )}
          <ShareActions title={post.title} />
        </footer>
      </div>

      {related.length > 0 && (
        <aside className="container mt-24" aria-labelledby="related-heading">
          <h2 id="related-heading" className="eyebrow mb-2">Keep reading</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {related.map(item => <PostCard key={String(item._id)} post={item} />)}
          </div>
        </aside>
      )}
    </article>
  );
}

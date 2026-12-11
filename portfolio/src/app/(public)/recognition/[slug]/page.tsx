import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PhotoGallery } from '@/components/public/PhotoGallery';
import { getPublicAchievement, getPublicProject, getPublicAchievements } from '@/lib/public-data';

// Pre-render every page at build time.
export async function generateStaticParams() {
  return (await getPublicAchievements()).map(item => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublicAchievement(slug);
  if (!item) return { title: 'Not found' };
  const images = item.images?.[0] ? [{ url: item.images[0].url }] : undefined;
  return {
    title: item.title,
    description: item.summary,
    openGraph: { title: item.title, description: item.summary, type: 'article', images },
    twitter: { card: 'summary_large_image', title: item.title, description: item.summary, images: images?.map(image => image.url) },
  };
}

export default async function RecognitionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getPublicAchievement(slug);
  if (!item) notFound();
  const project = item.project ? await getPublicProject(item.project) : null;
  const facts = [
    ['Recognition', item.award],
    ['Event', item.event],
    ['Organised by', item.organiser],
    ['Date', format(new Date(item.date), 'd MMMM yyyy')],
    ['Venue', item.location],
    ['Prize', item.prize],
  ].filter((fact): fact is [string, string] => !!fact[1]);

  return (
    <article className="pb-24">
      <div className="container pt-10 md:pt-14">
        <Link href="/recognition" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />All recognition
        </Link>
        <header className="mt-8 max-w-5xl">
          <p className="eyebrow">{item.kind === 'event' ? 'Event' : 'Award'}</p>
          <h1 className="mt-3 text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.01em]">{item.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted-foreground 2xl:text-2xl">{item.summary}</p>
        </header>
        <dl className="mt-10 flex flex-wrap gap-px overflow-hidden rounded-lg border border-border bg-border shadow-card">
          {facts.map(([label, value]) => (
            <div key={label} className="min-w-0 flex-1 basis-[calc(50%-1px)] bg-card p-4 sm:basis-[calc(33.333%-1px)] sm:p-5 xl:basis-0">
              <dt className="eyebrow">{label}</dt>
              <dd className="mt-1.5 text-sm leading-snug sm:text-base">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {!!item.images?.length && (
        <div className="container mt-6">
          <PhotoGallery photos={item.images} />
        </div>
      )}

      <div className="container mt-14 grid gap-12 md:mt-20 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16 2xl:grid-cols-[minmax(0,1fr)_440px] 2xl:gap-24">
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold tracking-tight">The story</h2>
          {item.body && (
            <div className="mt-5 max-w-[75ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
              {item.body.split(/\n\s*\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </div>
          )}
        </div>

        <aside className="h-fit space-y-6 lg:sticky lg:top-24">
          {project && (
            <div className="rounded-lg border border-border bg-card shadow-card p-6">
              <p className="eyebrow">The project</p>
              <p className="mt-2 text-lg font-semibold">{project.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              <Button asChild variant="outline" className="mt-5 w-full"><Link href={`/projects/${project.slug}`}>Read the case study</Link></Button>
            </div>
          )}
          {!!item.sources?.length && (
            <section aria-labelledby="coverage" className="rounded-lg border border-border bg-card shadow-card p-6">
              <h2 id="coverage" className="eyebrow">Coverage</h2>
              <ul className="mt-3 divide-y divide-border">
                {item.sources.map(source => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-3 text-sm hover:text-primary">
                      <span>{source.label}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </article>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PhotoGallery } from '@/components/public/PhotoGallery';
import { getPublicAchievement, getPublicProject } from '@/lib/public-data';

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
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_280px] md:gap-16">
          <header>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{item.title}</h1>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted-foreground">{item.summary}</p>
          </header>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-1 md:pt-2">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {!!item.images?.length && (
        <div className="container mt-12">
          <PhotoGallery photos={item.images} />
        </div>
      )}

      <div className="container mt-14 max-w-3xl space-y-12">
        {item.body && (
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {item.body.split(/\n\s*\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </div>
        )}

        {project && (
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">The project</p>
              <p className="mt-1 text-lg font-semibold">{project.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{project.description}</p>
            </div>
            <Button asChild variant="outline" className="shrink-0"><Link href={`/projects/${project.slug}`}>Read the case study</Link></Button>
          </div>
        )}

        {!!item.sources?.length && (
          <section aria-labelledby="coverage">
            <h2 id="coverage" className="eyebrow">Coverage</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {item.sources.map(source => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4 hover:text-primary">
                    <span>{source.label}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}

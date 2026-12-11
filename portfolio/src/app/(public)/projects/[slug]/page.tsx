import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Award, ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PhotoGallery } from '@/components/public/PhotoGallery';
import { getAchievementsForProject, getPublicProject, getPublicProjects } from '@/lib/public-data';
import { MediaFrame } from '@/components/public/MediaFrame';

// Pre-render every page at build time.
export async function generateStaticParams() {
  return (await getPublicProjects()).map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicProject(slug);
  if (!project) return { title: 'Project not found' };
  const images = project.imageUrl ? [{ url: project.imageUrl }] : undefined;
  return {
    title: project.title,
    description: project.description,
    openGraph: { title: project.title, description: project.description, images, type: 'article' },
    twitter: { card: 'summary_large_image', title: project.title, description: project.description, images: images?.map(image => image.url) },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Prose({ children }: { children?: string }) {
  if (!children) return null;
  return <p className="max-w-[75ch] whitespace-pre-line text-lg leading-relaxed text-muted-foreground">{children}</p>;
}

function List({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="mb-3 font-semibold">{title}</h3>
      <ul className="space-y-2 text-muted-foreground">
        {items.map((item, index) => (
          <li key={index} className="flex gap-3 leading-relaxed">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Items({ items }: { items: { title: string; description: string }[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
      {items.map((item, index) => (
        <div key={index} className="rounded-lg border border-border bg-card shadow-card p-5">
          <dt className="font-semibold">{item.title}</dt>
          <dd className="mt-1.5 leading-relaxed text-muted-foreground">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

const architectureLabels: Record<string, string> = { pattern: 'Pattern', communication: 'Communication', authentication: 'Authentication', monitoring: 'Monitoring' };

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, all] = await Promise.all([getPublicProject(slug), getPublicProjects()]);
  if (!project) notFound();
  const awards = await getAchievementsForProject(project.slug);

  const index = all.findIndex(item => item.slug === project.slug);
  const next = all.length > 1 ? all[(index + 1) % all.length] : null;
  const stack = project.techStack;
  const architecture = Object.entries(project.architecture || {}).filter(([, value]) => typeof value === 'string' && value.trim());
  const gallery = Object.entries(project.screenshots || {}).filter((entry): entry is [string, string] => typeof entry[1] === 'string' && !!entry[1]);
  const facts = [
    project.role && ['Role', project.role],
    project.category && ['Type', project.category],
    project.duration && ['Timeline', project.duration],
  ].filter(Boolean) as [string, string][];
  const links = (project.liveUrl || project.githubUrl) ? (
    <div className="mt-7 flex flex-wrap gap-3">
      {project.liveUrl && <Button asChild size="lg"><a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" />Visit live site</a></Button>}
      {project.githubUrl && <Button asChild size="lg" variant="outline"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" />View source</a></Button>}
    </div>
  ) : null;

  return (
    <article className="pb-24">
      <div className="container pt-10 md:pt-14">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />All projects
        </Link>
        <header className="mt-8 max-w-5xl">
          {project.category && <p className="eyebrow">{project.category}</p>}
          <h1 className="mt-3 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.01em]">{project.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted-foreground 2xl:text-2xl">{project.subtitle || project.description}</p>
          {links}
        </header>
      </div>

      {project.imageUrl && (
        <div className="container mt-10 md:mt-12">
          <MediaFrame src={project.imageUrl} alt={`${project.title} preview`} preload zoom={false} sizes="100vw" className="mx-auto aspect-[16/10] w-full max-w-[1400px] rounded-lg border border-border shadow-card" />
        </div>
      )}

      <div className="container mt-14 grid gap-12 md:mt-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 2xl:grid-cols-[minmax(0,1fr)_400px] 2xl:gap-24">
      <aside className="order-first h-fit space-y-6 rounded-lg border border-border bg-card shadow-card p-6 lg:sticky lg:top-24 lg:order-last">
        {facts.length > 0 && (
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {!!project.technologies?.length && (
          <div>
            <p className="eyebrow">Built with</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {project.technologies.map(item => <li key={item} className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">{item}</li>)}
            </ul>
          </div>
        )}
        {awards.length > 0 && (
          <div>
            <p className="eyebrow">Recognition</p>
            <ul className="mt-2 space-y-2">
              {awards.map(item => (
                <li key={item.slug}>
                  <Link href={`/recognition/${item.slug}`} className="group flex items-start gap-2.5 text-sm">
                    <Award aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="group-hover:text-primary">{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="border-t border-border pt-5 text-sm">
          <p className="text-muted-foreground">Building something similar?</p>
          <Link href="/contact" className="mt-1 inline-flex items-center gap-1.5 font-medium hover:text-primary">Let’s talk <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
        </div>
      </aside>
      <div className="min-w-0 space-y-16">
        {(project.overview || project.longDescription) && <Section title="Overview"><Prose>{project.overview || project.longDescription}</Prose></Section>}
        {project.problem && <Section title="The problem"><Prose>{project.problem}</Prose></Section>}
        {(project.solution?.description || project.solution?.coreLogic) && (
          <Section title="The solution">
            <Prose>{project.solution.description}</Prose>
            {project.solution.coreLogic && (
              <div className="border-l-2 border-primary pl-5">
                <h3 className="font-semibold">Core logic</h3>
                <p className="mt-2 whitespace-pre-line leading-relaxed text-muted-foreground">{project.solution.coreLogic}</p>
              </div>
            )}
          </Section>
        )}
        {!!project.features?.length && <Section title="Key features"><Items items={project.features} /></Section>}
        {!!(stack?.frontend?.length || stack?.backend?.length || stack?.database?.length) && (
          <Section title="Technology">
            <div className="grid gap-8 sm:grid-cols-3">
              <List title="Frontend" items={stack?.frontend} />
              <List title="Backend" items={stack?.backend} />
              <List title="Data & infrastructure" items={stack?.database} />
            </div>
          </Section>
        )}
        {architecture.length > 0 && (
          <Section title="Architecture">
            <Items items={architecture.map(([key, value]) => ({ title: architectureLabels[key] || key, description: value as string }))} />
          </Section>
        )}
        {gallery.length > 0 && <Section title="Gallery"><PhotoGallery aspect="aspect-[16/10]" photos={gallery.map(([caption, url]) => ({ url, caption }))} /></Section>}
        {!!(project.yourRole?.frontend?.length || project.yourRole?.backend?.length || project.yourRole?.deployment?.length) && (
          <Section title="My role">
            <div className="grid gap-8 sm:grid-cols-3">
              <List title="Frontend" items={project.yourRole?.frontend} />
              <List title="Backend" items={project.yourRole?.backend} />
              <List title="Deployment" items={project.yourRole?.deployment} />
            </div>
          </Section>
        )}
        {!!project.challenges?.length && (
          <Section title="Challenges">
            <div className="space-y-8">
              {project.challenges.map((challenge, i) => (
                <div key={i} className="grid gap-4 sm:grid-cols-2 sm:gap-10">
                  {challenge.problem && <div><h3 className="eyebrow !text-muted-foreground">Challenge</h3><p className="mt-2 leading-relaxed">{challenge.problem}</p></div>}
                  {challenge.solution && <div><h3 className="eyebrow">Approach</h3><p className="mt-2 leading-relaxed text-muted-foreground">{challenge.solution}</p></div>}
                </div>
              ))}
            </div>
          </Section>
        )}
        {!!(project.outcome?.whatWorks?.length || project.outcome?.learnings?.length || project.outcome?.improvements?.length) && (
          <Section title="Outcome">
            <div className="grid gap-8 sm:grid-cols-3">
              <List title="What works" items={project.outcome?.whatWorks} />
              <List title="What I learned" items={project.outcome?.learnings} />
              <List title="Next steps" items={project.outcome?.improvements} />
            </div>
          </Section>
        )}
      </div>
      </div>

      {next && (
        <div className="container mt-24">
          <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-6 border-t border-border pt-8">
            <div>
              <p className="eyebrow">Next project</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight group-hover:text-primary">{next.title}</p>
            </div>
            <ArrowRight aria-hidden="true" className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </article>
  );
}

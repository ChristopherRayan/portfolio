import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PhotoGallery } from '@/components/public/PhotoGallery';
import { getAchievementsForProject, getPublicProject, getPublicProjects } from '@/lib/public-data';
import { RecognitionCard } from '@/components/public/ui';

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
  return <p className="whitespace-pre-line text-lg leading-relaxed text-muted-foreground">{children}</p>;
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
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {items.map((item, index) => (
        <div key={index}>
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
    project.category && ['Type', project.category],
    project.duration && ['Timeline', project.duration],
  ].filter(Boolean) as [string, string][];

  return (
    <article className="pb-24">
      <div className="container pt-10 md:pt-14">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />All projects
        </Link>
        <header className="mt-10 grid gap-10 md:grid-cols-[1fr_280px] md:gap-16">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted-foreground">{project.subtitle || project.description}</p>
          </div>
          <div className="space-y-6 md:pt-2">
            {facts.length > 0 && (
              <dl className="space-y-4">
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
                <p className="mt-1">{project.technologies.join(', ')}</p>
              </div>
            )}
            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-2">
                {project.liveUrl && <Button asChild size="sm"><a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" />Live site</a></Button>}
                {project.githubUrl && <Button asChild size="sm" variant="outline"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" />Source</a></Button>}
              </div>
            )}
          </div>
        </header>
      </div>

      {project.imageUrl && (
        <div className="container mt-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-muted/50">
            <Image src={project.imageUrl} alt={`${project.title} preview`} fill preload sizes="(max-width: 1120px) 100vw, 1060px" className="object-contain" />
          </div>
        </div>
      )}

      <div className="container mt-16 max-w-3xl space-y-16">
        {(project.overview || project.longDescription) && <Section title="Overview"><Prose>{project.overview || project.longDescription}</Prose></Section>}
        {awards.length > 0 && (
          <Section title="Recognition">
            <div className="grid gap-6 sm:grid-cols-2">
              {awards.map(item => <RecognitionCard key={item.slug} item={item} />)}
            </div>
          </Section>
        )}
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
        {gallery.length > 0 && <Section title="Gallery"><PhotoGallery photos={gallery.map(([caption, url]) => ({ url, caption }))} /></Section>}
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
        {!!project.security?.length && <Section title="Security"><Items items={project.security} /></Section>}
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

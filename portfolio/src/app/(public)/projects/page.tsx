import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectCard, SectionHeader } from '@/components/public/ui';
import { getProjectAwardBadges, getPublicProjects } from '@/lib/public-data';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects and case studies in web development and design.',
};

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [{ category }, projects, badges] = await Promise.all([searchParams, getPublicProjects(), getProjectAwardBadges()]);
  const categories = [...new Set(projects.map(project => project.category).filter(Boolean))];
  const active = category && categories.includes(category) ? category : null;
  const shown = active ? projects.filter(project => project.category === active) : projects;
  const filterClass = (selected: boolean) => cn(
    'rounded-full border px-4 py-1.5 text-sm transition-colors',
    selected ? 'border-foreground bg-foreground text-background' : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground',
  );

  return (
    <div className="container pb-24 pt-14 md:pt-20">
      <SectionHeader as="h1" eyebrow="Work" title="Projects" description="Case studies covering the problem, my approach, and what I learned along the way." />
      {categories.length > 1 && (
        <nav aria-label="Filter projects by category" className="-mt-2 mb-12 flex flex-wrap gap-2">
          <Link href="/projects" scroll={false} aria-current={!active ? 'page' : undefined} className={filterClass(!active)}>All</Link>
          {categories.map(item => (
            <Link key={item} href={`/projects?category=${encodeURIComponent(item)}`} scroll={false} aria-current={active === item ? 'page' : undefined} className={filterClass(active === item)}>
              {item}
            </Link>
          ))}
        </nav>
      )}
      {shown.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:gap-6">
          {shown.map((project, index) => <ProjectCard key={String(project._id)} project={project} priority={index < 3} badge={badges[project.slug]} />)}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border px-6 py-16 text-center">
          <h2 className="text-xl font-semibold">Case studies are on their way</h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">In the meantime, I’m happy to walk you through my work directly.</p>
          <Link href="/contact" className="mt-5 inline-block font-medium text-primary">Get in touch →</Link>
        </div>
      )}
    </div>
  );
}

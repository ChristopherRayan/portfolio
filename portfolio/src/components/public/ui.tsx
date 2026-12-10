import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Facebook, Instagram, Mail } from 'lucide-react';
import { format } from 'date-fns';
import type { IProject } from '@/models/Project';
import type { IBlog } from '@/models/Blog';
import { cn } from '@/lib/utils';

export function SectionHeader({ eyebrow, title, description, action, as: Heading = 'h2', className }: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <div className={cn('mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <Heading className={cn('font-semibold tracking-tight', Heading === 'h1' ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl')}>{title}</Heading>
        {description && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary">
      {children}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function ProjectCard({ project, priority = false }: { project: IProject; priority?: boolean }) {
  const href = `/projects/${project.slug || project._id}`;
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted">
        <Image
          src={project.imageUrl || '/programming_bg_v2.png'}
          alt=""
          fill
          preload={priority}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 360px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
        <span className="font-mono uppercase tracking-wider">{project.category || 'Development'}</span>
      </div>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">
        <Link href={href} className="after:absolute after:inset-0 group-hover:text-primary">{project.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-2 leading-relaxed text-muted-foreground">{project.description}</p>
      {!!project.technologies?.length && (
        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground" aria-label="Technologies">
          {project.technologies.slice(0, 4).map(tech => <li key={tech}>{tech}</li>)}
        </ul>
      )}
    </article>
  );
}

export function PostCard({ post }: { post: IBlog }) {
  return (
    <article className="group relative flex flex-col border-t border-border pt-6">
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
        <span className="text-primary">{post.category}</span>
        {post.createdAt && <time dateTime={new Date(post.createdAt).toISOString()}>{format(new Date(post.createdAt), 'MMM d, yyyy')}</time>}
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-primary">{post.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
    </article>
  );
}

const socialIcons = { github: Github, linkedin: Linkedin, facebook: Facebook, instagram: Instagram } as const;
const socialLabels = { github: 'GitHub', linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram' } as const;

export function SocialLinks({ links, email, className }: {
  links?: Partial<Record<keyof typeof socialIcons, string>>;
  email?: string;
  className?: string;
}) {
  const items = (Object.keys(socialIcons) as (keyof typeof socialIcons)[])
    .map(key => ({ key, url: links?.[key] }))
    .filter((item): item is { key: keyof typeof socialIcons; url: string } => !!item.url && /^https?:\/\//.test(item.url));
  if (!items.length && !email) return null;
  const linkClass = 'flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary';
  return (
    <ul className={cn('flex items-center gap-2', className)} aria-label="Elsewhere">
      {email && <li><a href={`mailto:${email}`} aria-label={`Email ${email}`} className={linkClass}><Mail className="h-4 w-4" /></a></li>}
      {items.map(({ key, url }) => {
        const Icon = socialIcons[key];
        return <li key={key}><a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${socialLabels[key]} (opens in a new tab)`} className={linkClass}><Icon className="h-4 w-4" /></a></li>;
      })}
    </ul>
  );
}

type RecognitionItem = {
  slug: string; title: string; kind: string; event: string; date: string | Date; summary: string; award?: string;
  images?: { url: string; caption?: string }[];
};

const kindLabel: Record<string, string> = { award: 'Award', event: 'Event', certification: 'Certification', press: 'Press' };

export function RecognitionCard({ item }: { item: RecognitionItem }) {
  const cover = item.images?.[0];
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50">
      {cover ? (
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image src={cover.url} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 360px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
      ) : (
        <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden bg-[#1c1a17] p-6 text-[#f5f3ef] ring-1 ring-inset ring-white/5">
          <span aria-hidden="true" className="h-1 w-10 rounded-full bg-[#e7c46a]" />
          <p className="text-2xl font-semibold leading-tight tracking-tight">{item.event}</p>
          <span aria-hidden="true" className="absolute -right-6 -top-6 h-28 w-28 rounded-full border border-white/15" />
          <span aria-hidden="true" className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/10" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          <span className="text-primary">{kindLabel[item.kind] || 'Award'}</span>
          <time dateTime={new Date(item.date).toISOString()}>{format(new Date(item.date), 'MMM yyyy')}</time>
        </p>
        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">
          <Link href={`/recognition/${item.slug}`} className="after:absolute after:inset-0 group-hover:text-primary">{item.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
      </div>
    </article>
  );
}

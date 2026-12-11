import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Award, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactCta } from '@/components/public/ContactCta';
import { PostCard, ProjectCard, RecognitionCard, SectionHeader, SocialLinks, TextLink } from '@/components/public/ui';
import { getFeaturedProjects, getProjectAwardBadges, getPublicAchievements, getPublicPosts, getPublicProfile, getPublicServices } from '@/lib/public-data';
import { getIconComponent } from '@/lib/iconMap';
import { site } from '@/lib/site';

export default async function HomePage() {
  const [profile, projects, services, posts, recognition, badges] = await Promise.all([
    getPublicProfile(), getFeaturedProjects(3), getPublicServices(), getPublicPosts(), getPublicAchievements(), getProjectAwardBadges(),
  ]);
  const awards = recognition.filter(item => item.kind === 'award' && item.featured).slice(0, 2);
  const portrait = profile.heroImageUrl || profile.profileImageUrl;

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    url: site.url,
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: profile.location },
    sameAs: Object.values(profile.socialLinks || {}).filter(Boolean),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }} />

      <section className="container grid items-center gap-12 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(300px,420px)] lg:gap-16 2xl:grid-cols-[minmax(0,1fr)_480px] 2xl:gap-24">
        <div className="min-w-0">
          <p className="eyebrow">{profile.title} · {profile.location}</p>
          <h1 className="mt-5 text-[clamp(2.6rem,6.4vw,7rem)] font-semibold leading-[0.98] tracking-[-0.01em]">
            {profile.name}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl 2xl:max-w-3xl 2xl:text-2xl">{profile.bio}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg"><Link href="/projects">View my work <ArrowUpRight aria-hidden="true" /></Link></Button>
            {profile.cvUrl && (
              <Button asChild size="lg" variant="outline">
                <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer"><Download aria-hidden="true" />Résumé</a>
              </Button>
            )}
            <SocialLinks links={profile.socialLinks} className="sm:ml-2" />
          </div>
          {awards.length > 0 && (
            <ul className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-2" aria-label="Recent awards">
              {awards.map(item => (
                <li key={item.slug}>
                  <Link href={`/recognition/${item.slug}`} className="group flex h-full items-start gap-3 rounded-lg border border-border bg-card p-4 shadow-card transition-all hover:border-primary/50 hover:shadow-card-hover">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Award aria-hidden="true" className="h-[18px] w-[18px]" /></span>
                    <span className="min-w-0">
                      <span className="block font-medium leading-snug group-hover:text-primary">{item.award?.split(' — ')[0]}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{item.event}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        {portrait && (
          <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border bg-muted shadow-card">
              <Image src={portrait} alt={`Portrait of ${profile.name}`} fill preload sizes="(max-width: 1023px) 360px, 480px" className="object-cover object-top" />
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-border">
        <div className="container py-20 md:py-28">
          <SectionHeader
            eyebrow="Selected work"
            title="Projects I’ve built"
            description="A few things I’ve designed and developed, with notes on the problems they solve and how they work."
            action={<TextLink href="/projects">All projects</TextLink>}
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:gap-6">
            {projects.map((project, index) => <ProjectCard key={String(project._id)} project={project} priority={index === 0} badge={badges[project.slug]} />)}
          </div>
        </div>
      </section>

      {recognition.length > 0 && (
        <section className="border-t border-border">
          <div className="container py-20 md:py-28">
            <SectionHeader
              eyebrow="Recognition"
              title="Awards & events"
              description="Msambizi, the AI teaching platform I lead engineering on, has won at university and national level."
              action={<TextLink href="/recognition">All recognition</TextLink>}
            />
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:gap-6">
              {[...recognition].sort((a, b) => Number(b.kind === 'award') - Number(a.kind === 'award')).slice(0, 3).map(item => <RecognitionCard key={item.slug} item={item} />)}
            </div>
          </div>
        </section>
      )}

      <section id="services" className="border-t border-border bg-muted/40">
        <div className="container py-20 md:py-28">
          <SectionHeader eyebrow="What I do" title="Where I can help" action={<TextLink href="/about">More about me</TextLink>} />
          <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border shadow-card sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map(service => {
              const Icon = getIconComponent(service.icon);
              return (
                <li key={service._id} className="bg-card p-7">
                  <Icon aria-hidden="true" className="h-5 w-5 text-primary" />
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{service.shortDesc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="border-t border-border">
          <div className="container py-20 md:py-28">
            <SectionHeader eyebrow="Writing" title="Notes from the work" action={<TextLink href="/blog">All articles</TextLink>} />
            <div className="grid gap-10 md:grid-cols-3">
              {posts.slice(0, 3).map(post => <PostCard key={String(post._id)} post={post} />)}
            </div>
          </div>
        </section>
      )}

      <ContactCta email={profile.email} />
    </>
  );
}

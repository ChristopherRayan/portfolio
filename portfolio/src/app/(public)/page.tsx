import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Award, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactCta } from '@/components/public/ContactCta';
import { PostCard, ProjectCard, RecognitionCard, SectionHeader, SocialLinks, TextLink } from '@/components/public/ui';
import { getFeaturedProjects, getPublicAchievements, getPublicPosts, getPublicProfile, getPublicServices } from '@/lib/public-data';
import { getIconComponent } from '@/lib/iconMap';
import { site } from '@/lib/site';

export default async function HomePage() {
  const [profile, projects, services, posts, recognition] = await Promise.all([
    getPublicProfile(), getFeaturedProjects(3), getPublicServices(), getPublicPosts(), getPublicAchievements(),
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

      <section className="container grid items-center gap-12 pb-20 pt-14 md:grid-cols-[1fr_320px] md:gap-16 md:pb-28 md:pt-24 lg:grid-cols-[1fr_380px]">
        <div>
          <p className="eyebrow">Based in {profile.location}</p>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl text-muted-foreground sm:text-2xl">{profile.title}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/85">{profile.bio}</p>
          {awards.length > 0 && (
            <ul className="mt-6 space-y-2" aria-label="Recent awards">
              {awards.map(item => (
                <li key={item.slug}>
                  <Link href={`/recognition/${item.slug}`} className="group inline-flex items-start gap-2.5 text-sm hover:text-primary">
                    <Award aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span><span className="font-medium">{item.award?.split(' — ')[0]}</span><span className="text-muted-foreground group-hover:text-primary"> · {item.event}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg"><Link href="/projects">View my work <ArrowUpRight aria-hidden="true" /></Link></Button>
            {profile.cvUrl && (
              <Button asChild size="lg" variant="outline">
                <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer"><Download aria-hidden="true" />Résumé</a>
              </Button>
            )}
          </div>
          <SocialLinks links={profile.socialLinks} className="mt-8" />
        </div>
        {portrait && (
          <div className="relative mx-auto w-full max-w-[300px] md:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted">
              <Image src={portrait} alt={`Portrait of ${profile.name}`} fill preload sizes="(max-width: 767px) 300px, 380px" className="object-cover object-top" />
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
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => <ProjectCard key={String(project._id)} project={project} priority={index === 0} />)}
          </div>
        </div>
      </section>

      {recognition.length > 0 && (
        <section className="border-t border-border">
          <div className="container py-20 md:py-28">
            <SectionHeader
              eyebrow="Recognition"
              title="Awards & events"
              description="Msambizi, the AI teaching platform I help build, has won at university and national level."
              action={<TextLink href="/recognition">All recognition</TextLink>}
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...recognition].sort((a, b) => Number(b.kind === 'award') - Number(a.kind === 'award')).slice(0, 3).map(item => <RecognitionCard key={item.slug} item={item} />)}
            </div>
          </div>
        </section>
      )}

      <section id="services" className="border-t border-border bg-muted/40">
        <div className="container py-20 md:py-28">
          <SectionHeader eyebrow="What I do" title="Where I can help" action={<TextLink href="/about">More about me</TextLink>} />
          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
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

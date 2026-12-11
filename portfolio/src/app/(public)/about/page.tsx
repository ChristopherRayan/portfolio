import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, BadgeCheck, Briefcase, Download, GraduationCap, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactCta } from '@/components/public/ContactCta';
import { RecognitionCard, SectionHeader, SocialLinks, TextLink } from '@/components/public/ui';
import { getPublicAchievements, getPublicProfile, getPublicProjects, getPublicSkills, groupSkills } from '@/lib/public-data';

export const metadata: Metadata = {
  title: 'About',
  description: 'Background, experience, recognition, skills and education.',
};

function Panel({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <section className="surface flex flex-col p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary"><Icon aria-hidden="true" className="h-5 w-5" /></span>
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      <div className="mt-6 flex-1">{children}</div>
    </section>
  );
}

export default async function AboutPage() {
  const [profile, skills, achievements, projects] = await Promise.all([
    getPublicProfile(), getPublicSkills(), getPublicAchievements(), getPublicProjects(),
  ]);
  const skillGroups = groupSkills(skills);
  const summary = (profile.professionalSummary || profile.bio).split(/\n\s*\n/).filter(Boolean);
  const awards = achievements.filter(item => item.kind === 'award');
  const highlights = [...achievements].sort((a, b) => Number(b.kind === 'award') - Number(a.kind === 'award')).slice(0, 3);
  const topAward = awards[0];
  const stats = [
    { value: awards.length, label: awards.length === 1 ? 'Innovation award' : 'Innovation awards' },
    { value: projects.filter(project => project.category !== 'Graphic Design').length, label: 'Software projects' },
    { value: profile.certifications.length, label: 'Cisco certifications' },
    { value: profile.languages.length, label: 'Languages spoken' },
  ].filter(stat => stat.value > 0);

  return (
    <>
      {/* Intro */}
      <section className="container grid items-center gap-12 pb-16 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 lg:pb-24 2xl:gap-28">
        <div>
          <p className="eyebrow">About me</p>
          <h1 className="mt-5 text-[clamp(2.6rem,5.6vw,5.5rem)] font-bold leading-[1.02]">
            Engineering ideas. <span className="italic text-primary">Building impact.</span>
          </h1>
          <p className="mt-6 text-lg font-medium">
            {profile.name} <span className="text-muted-foreground">— {profile.title}, {profile.location}</span>
          </p>
          <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
            {summary.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {profile.cvUrl && (
              <Button asChild size="lg">
                <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer"><Download aria-hidden="true" />Download résumé</a>
              </Button>
            )}
            <Button asChild size="lg" variant="outline" className="bg-card">
              <Link href="/projects">See my work<ArrowRight aria-hidden="true" /></Link>
            </Button>
            <SocialLinks links={profile.socialLinks} email={profile.email} className="sm:ml-2" />
          </div>
        </div>

        {profile.profileImageUrl && (
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full rounded-lg bg-primary/15 sm:-bottom-6 sm:-right-6" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border bg-muted shadow-card">
              <Image src={profile.profileImageUrl} alt={`Portrait of ${profile.name}`} fill preload sizes="(max-width: 1023px) 90vw, 40vw" className="object-cover object-top" />
            </div>
            {topAward && (
              <Link
                href={`/recognition/${topAward.slug}`}
                className="surface absolute -left-3 bottom-8 flex max-w-[85%] items-center gap-3 p-4 transition-shadow hover:shadow-card-hover sm:-left-8"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground"><Award aria-hidden="true" className="h-5 w-5" /></span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-snug">{topAward.award?.split('—')[0].trim() || topAward.title}</span>
                  <span className="block truncate text-xs text-muted-foreground">{topAward.event}</span>
                </span>
              </Link>
            )}
          </div>
        )}
      </section>

      {/* At a glance */}
      {stats.length > 0 && (
        <section className="container">
          <div className="surface overflow-hidden">
            <dl className={`grid grid-cols-2 gap-px bg-border ${stats.length === 4 ? 'lg:grid-cols-4' : stats.length === 3 ? 'lg:grid-cols-3' : ''}`}>
              {stats.map(stat => (
                <div key={stat.label} className="flex flex-col-reverse bg-card px-6 py-7 sm:px-8">
                  <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
                  <dd className="font-stat text-5xl leading-none text-primary sm:text-6xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Experience */}
      {!!profile.experience.length && (
        <section className="container py-20 md:py-28">
          <SectionHeader eyebrow="Experience" title="Where I’ve worked" description="Building products, running networks and taking ideas from concept to recognition." />
          <ol className="relative space-y-6 border-l border-border pl-8 sm:pl-12">
            {profile.experience.map((job, index) => (
              <li key={index} className="relative">
                <span aria-hidden="true" className="absolute -left-[calc(2rem+5px)] top-8 flex h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background sm:-left-[calc(3rem+5px)]" />
                <article className="surface p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div>
                      <h3 className="text-xl font-semibold sm:text-2xl">{job.role}</h3>
                      <p className="mt-1 flex items-center gap-2 font-medium text-primary"><Briefcase aria-hidden="true" className="h-4 w-4" />{job.company}</p>
                    </div>
                    {job.period && <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{job.period}</span>}
                  </div>
                  {!!job.highlights?.length && (
                    <ul className="mt-5 grid gap-3 text-muted-foreground xl:grid-cols-2 xl:gap-x-10">
                      {job.highlights.map((highlight, i) => (
                        <li key={i} className="flex gap-3 leading-relaxed">
                          <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Recognition */}
      {highlights.length > 0 && (
        <section className="border-y border-border bg-card/60 py-20 md:py-28">
          <div className="container">
            <SectionHeader
              eyebrow="Recognition"
              title="Awards & milestones"
              description="Work that has been recognised at university and national level."
              action={<TextLink href="/recognition">All recognition</TextLink>}
            />
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:gap-6">
              {highlights.map(item => <RecognitionCard key={item.slug} item={item} />)}
            </div>
          </div>
        </section>
      )}

      {/* Skills */}
      {skillGroups.length > 0 && (
        <section id="skills" className="container py-20 md:py-28">
          <SectionHeader eyebrow="Skills" title="What I work with" />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:gap-6">
            {skillGroups.map(group => (
              <div key={group.category} className="surface p-6">
                <h3 className="text-lg font-semibold">{group.category}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.names.map(name => <li key={name} className="rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium">{name}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education, certifications, languages */}
      <section className="container pb-20 md:pb-28">
        <div className="grid gap-5 lg:grid-cols-3 2xl:gap-6">
          {!!profile.education.length && (
            <Panel icon={GraduationCap} title="Education">
              <ul className="space-y-5">
                {profile.education.map((item, index) => (
                  <li key={index}>
                    <p className="font-semibold leading-snug">{item.degree}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.institution}{item.status && <> · <span className="text-primary">{item.status}</span></>}</p>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          {!!profile.certifications.length && (
            <Panel icon={BadgeCheck} title="Certifications">
              <ul className="space-y-5">
                {profile.certifications.map((cert, index) => (
                  <li key={index}>
                    <p className="font-semibold leading-snug">{cert.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{cert.org}{cert.year && <> · <span className="text-primary">{cert.year}</span></>}</p>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          {!!profile.languages.length && (
            <Panel icon={Languages} title="Languages">
              <ul className="divide-y divide-border">
                {profile.languages.map((language, index) => (
                  <li key={index} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                    <span className="font-semibold">{language.name}</span>
                    <span className="text-sm text-muted-foreground">{language.level}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </div>
      </section>

      <ContactCta email={profile.email} />
    </>
  );
}

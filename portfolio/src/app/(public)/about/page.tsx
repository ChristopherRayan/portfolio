import type { Metadata } from 'next';
import Image from 'next/image';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactCta } from '@/components/public/ContactCta';
import { SocialLinks } from '@/components/public/ui';
import { getPublicProfile, getPublicSkills, groupSkills } from '@/lib/public-data';

export const metadata: Metadata = {
  title: 'About',
  description: 'Background, experience, skills and education.',
};

function Block({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid gap-6 border-t border-border py-12 md:grid-cols-[220px_1fr] md:gap-12 md:py-16">
      <h2 className="eyebrow pt-1">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function AboutPage() {
  const [profile, skills] = await Promise.all([getPublicProfile(), getPublicSkills()]);
  const skillGroups = groupSkills(skills);
  const summary = (profile.professionalSummary || profile.bio).split(/\n\s*\n/).filter(Boolean);

  return (
    <>
      <div className="container">
        <header className="grid gap-10 pb-14 pt-14 md:grid-cols-[1fr_260px] md:gap-16 md:pb-20 md:pt-20">
          <div>
            <p className="eyebrow mb-4">About</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{profile.title}</h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
              {summary.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {profile.cvUrl && (
                <Button asChild size="lg">
                  <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer"><Download aria-hidden="true" />Download résumé</a>
                </Button>
              )}
              <SocialLinks links={profile.socialLinks} email={profile.email} />
            </div>
          </div>
          {profile.profileImageUrl && (
            <div className="relative order-first aspect-square w-40 overflow-hidden rounded-2xl border border-border bg-muted md:order-none md:aspect-[4/5] md:w-full">
              <Image src={profile.profileImageUrl} alt={`Portrait of ${profile.name}`} fill sizes="(max-width: 767px) 160px, 260px" className="object-cover object-top" />
            </div>
          )}
        </header>

        <Block title="Experience">
          <ol className="space-y-10">
            {profile.experience.map((job, index) => (
              <li key={index}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
                  {job.period && <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{job.period}</span>}
                </div>
                <p className="text-primary">{job.company}</p>
                {!!job.highlights?.length && (
                  <ul className="mt-4 space-y-2 text-muted-foreground">
                    {job.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-3 leading-relaxed">
                        <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-primary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </Block>

        <Block id="skills" title="Skills">
          <dl className="divide-y divide-border">
            {skillGroups.map(group => (
              <div key={group.category} className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="font-medium">{group.category}</dt>
                <dd className="text-muted-foreground">{group.names.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="Education">
          <ul className="space-y-6">
            {profile.education.map((item, index) => (
              <li key={index} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <div>
                  <h3 className="font-semibold tracking-tight">{item.degree}</h3>
                  <p className="text-muted-foreground">{item.institution}</p>
                </div>
                {item.status && <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{item.status}</span>}
              </li>
            ))}
          </ul>
        </Block>

        {!!profile.certifications.length && (
          <Block title="Certifications">
            <ul className="space-y-4">
              {profile.certifications.map((cert, index) => (
                <li key={index} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <div>
                    <h3 className="font-semibold tracking-tight">{cert.name}</h3>
                    <p className="text-muted-foreground">{cert.org}</p>
                  </div>
                  {cert.year && <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{cert.year}</span>}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {!!profile.languages.length && (
          <Block title="Languages">
            <p className="text-muted-foreground">
              {profile.languages.map((language, index) => (
                <span key={index}>
                  {index > 0 && <span aria-hidden="true"> · </span>}
                  <span className="text-foreground">{language.name}</span> ({language.level.toLowerCase()})
                </span>
              ))}
            </p>
          </Block>
        )}
      </div>
      <ContactCta email={profile.email} />
    </>
  );
}

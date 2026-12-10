import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/public/ContactForm';
import { SocialLinks } from '@/components/public/ui';
import { getPublicProfile } from '@/lib/public-data';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch about a project, a role, or a question.',
};

export default async function ContactPage() {
  const profile = await getPublicProfile();
  const details = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    profile.phone && { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}` },
    profile.location && { icon: MapPin, label: 'Location', value: profile.location },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href?: string }[];

  return (
    <div className="container grid gap-12 pb-24 pt-14 md:grid-cols-[1fr_1.2fr] md:gap-16 md:pt-20">
      <div>
        <p className="eyebrow mb-4">Contact</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let’s work together</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
          Tell me about your project, role, or idea. The form goes straight to my inbox — or reach me directly.
        </p>
        <dl className="mt-10 space-y-5">
          {details.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-start gap-4">
              <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="break-all">{href ? <a href={href} className="hover:text-primary">{value}</a> : value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <SocialLinks links={profile.socialLinks} className="mt-10" />
      </div>
      <Suspense fallback={null}>
        <ContactForm />
      </Suspense>
    </div>
  );
}

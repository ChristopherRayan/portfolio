import Link from 'next/link';
import { Navigation, type NavItem } from '@/components/public/Navigation';
import { SocialLinks } from '@/components/public/ui';
import { getPublicProfile, hasPublishedPosts } from '@/lib/public-data';
import { site } from '@/lib/site';

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const [profile, hasPosts] = await Promise.all([getPublicProfile(), hasPublishedPosts()]);
  // The blog link only appears once there is something to read.
  const items: NavItem[] = [
    { name: 'Work', href: '/projects' },
    { name: 'Recognition', href: '/recognition' },
    { name: 'About', href: '/about' },
    ...(hasPosts ? [{ name: 'Writing', href: '/blog' }] : []),
    { name: 'Contact', href: '/contact' },
  ];
  return (
    <div className="site flex min-h-svh flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground">
        Skip to content
      </a>
      <Navigation items={items} brand={site.shortName} />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <footer className="border-t border-border">
        <div className="container flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-sm">
            <p className="font-medium">{profile.name}</p>
            <p className="text-muted-foreground">{profile.title} · {profile.location}</p>
          </div>
          <div className="flex flex-col gap-4 sm:items-end">
            <SocialLinks links={profile.socialLinks} email={profile.email} />
            <nav aria-label="Footer" className="flex gap-5 text-sm text-muted-foreground">
              {items.map(item => <Link key={item.href} href={item.href} className="hover:text-foreground">{item.name}</Link>)}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

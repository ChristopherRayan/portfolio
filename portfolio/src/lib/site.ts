// Site-wide identity. Profile content (bio, photo, links) is managed in the admin;
// these values cover metadata and fallbacks when the CMS is unavailable.
export const site = {
  name: 'Christopher Rayan Kuchawo',
  shortName: 'CRK',
  role: 'Full Stack Developer',
  description:
    'Full stack developer in Malawi building fast, accessible web applications with React, Next.js and Node.js, backed by a foundation in networking and security.',
  url: process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || 'http://localhost:3000',
} as const;

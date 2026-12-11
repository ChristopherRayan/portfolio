// Site-wide identity used for metadata. Profile content (bio, photo, links) lives in src/content/profile.ts.
export const site = {
  name: 'Christopher Rayan Kuchawo',
  shortName: 'CRK',
  role: 'Software Engineer & Technology Innovator',
  description:
    'Award-winning software engineer in Malawi building products like Msambizi with React, Next.js and Node.js, backed by a foundation in networking and security.',
  url: process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || 'http://localhost:3000',
} as const;

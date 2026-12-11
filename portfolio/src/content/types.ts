// Shapes of the content files in this folder. Edit the content, not these types,
// unless you are adding a new field to the site.

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  role?: string;
  duration?: string;
  /** One or two sentences, shown on project cards. */
  description: string;
  longDescription?: string;
  overview?: string;
  problem?: string;
  solution?: { description: string; coreLogic?: string };
  features?: { title: string; description: string }[];
  technologies: string[];
  techStack?: { frontend?: string[]; backend?: string[]; database?: string[] };
  architecture?: Record<string, string>;
  yourRole?: { frontend?: string[]; backend?: string[]; deployment?: string[] };
  challenges?: { problem: string; solution: string }[];
  outcome?: { whatWorks?: string[]; learnings?: string[]; improvements?: string[] };
  /** Card and header image: a 1440×900 desktop screenshot fills it exactly. */
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  /** Featured projects appear on the home page (first three). */
  featured: boolean;
  /** Gallery: caption → image path. */
  screenshots?: Record<string, string>;
};

export type Achievement = {
  slug: string;
  kind: 'award' | 'event' | 'certification' | 'press';
  title: string;
  award?: string;
  event: string;
  organiser?: string;
  /** ISO date, e.g. '2026-12-04'. */
  date: string;
  location?: string;
  prize?: string;
  /** Slug of the related project, if any. */
  project?: string;
  featured?: boolean;
  summary: string;
  /** Paragraphs separated by a blank line. */
  body?: string;
  images: { url: string; caption?: string }[];
  sources: { label: string; url: string }[];
};

export type Experience = { role: string; company: string; period?: string; highlights?: string[] };

export type Profile = {
  name: string;
  title: string;
  email: string;
  phone?: string;
  location: string;
  bio: string;
  professionalSummary?: string;
  profileImageUrl?: string;
  heroImageUrl?: string;
  cvUrl?: string;
  socialLinks: { github?: string; linkedin?: string; facebook?: string; instagram?: string };
  experience: Experience[];
  education: { degree: string; institution: string; status?: string }[];
  certifications: { name: string; org: string; year?: string }[];
  languages: { name: string; level: string }[];
};

export type Skill = { name: string; category: string };
export type Service = { title: string; shortDesc: string; icon: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category?: string;
  tags?: string[];
  coverImage?: string;
  date: string;
  /** Rendered HTML (only present on the full post). */
  content?: string;
};

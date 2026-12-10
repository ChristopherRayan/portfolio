import 'server-only';
import dbConnect from '@/lib/db';
import Profile, { IProfile } from '@/models/Profile';
import Project, { IProject } from '@/models/Project';
import Skill from '@/models/Skill';
import Service from '@/models/Service';
import Blog, { IBlog } from '@/models/Blog';
import Achievement, { IAchievement } from '@/models/Achievement';
import { recognition } from '@/content/recognition';
import { defaultProfile, defaultServices, defaultSkills, localProjects } from './public-defaults';
import { sanitizeArticle } from './sanitize';

// Public pages remain readable when the CMS is unconfigured or temporarily unavailable.
// Writes still fail explicitly rather than pretending messages or edits were saved.
export async function readPublic<T>(query: () => Promise<unknown>, fallback: T): Promise<T> {
  if (!process.env.MONGODB_URI) return fallback;
  try {
    await dbConnect();
    return JSON.parse(JSON.stringify(await query())) as T;
  } catch (error) {
    console.error('Public content is temporarily unavailable:', error instanceof Error ? error.message : 'Database error');
    return fallback;
  }
}

export type PublicProfile = Pick<IProfile,
  'name' | 'title' | 'bio' | 'professionalSummary' | 'email' | 'phone' | 'location' | 'profileImageUrl' | 'heroImageUrl' |
  'cvUrl' | 'socialLinks' | 'experience' | 'education' | 'certifications' | 'languages'>;
export type PublicSkill = { _id?: string; name: string; category: string; order?: number };
export type PublicService = { _id: string; title: string; shortDesc: string; icon: string };

const nonEmpty = <T,>(value: T[] | undefined, fallback: T[]) => (value?.length ? value : fallback);

export async function getPublicProfile(): Promise<PublicProfile> {
  const stored = await readPublic<Partial<PublicProfile> | null>(
    () => Profile.findOne({}).select('-dateOfBirth -references').lean().exec(),
    null,
  );
  const profile = { ...defaultProfile, ...stored } as unknown as PublicProfile;
  // Empty CMS sections fall back to the resume content instead of rendering blank.
  return {
    ...profile,
    experience: nonEmpty(stored?.experience, defaultProfile.experience as PublicProfile['experience']),
    education: nonEmpty(stored?.education, defaultProfile.education as PublicProfile['education']),
    certifications: nonEmpty(stored?.certifications, defaultProfile.certifications as PublicProfile['certifications']),
    languages: nonEmpty(stored?.languages, defaultProfile.languages as PublicProfile['languages']),
    socialLinks: profile.socialLinks || {},
  };
}

export async function getPublicProjects() {
  return readPublic<IProject[]>(() => Project.find({}).sort({ order: 1 }).lean().exec(), localProjects as unknown as IProject[]);
}

export async function getFeaturedProjects(limit = 3) {
  const projects = await getPublicProjects();
  const featured = projects.filter(project => project.featured);
  return (featured.length ? featured : projects).slice(0, limit);
}

export async function getPublicProject(slug: string) {
  return readPublic<IProject | null>(
    () => Project.findOne({ slug }).lean().exec(),
    (localProjects.find(project => project.slug === slug) || null) as unknown as IProject | null,
  );
}

export async function getPublicSkills(): Promise<PublicSkill[]> {
  const skills = await readPublic<PublicSkill[]>(() => Skill.find({}).select('name category order').sort({ order: 1 }).lean().exec(), []);
  return skills.length ? skills : defaultSkills;
}

export async function getPublicServices(): Promise<PublicService[]> {
  const services = await readPublic<PublicService[]>(
    () => Service.find({ active: true }).select('title shortDesc icon order').sort({ order: 1 }).lean().exec(),
    [],
  );
  return services.length ? services : defaultServices;
}

export async function getPublicPosts() {
  return readPublic<IBlog[]>(
    () => Blog.find({ published: true }).select('-content').sort({ createdAt: -1 }).lean().exec(),
    [],
  );
}

export async function hasPublishedPosts() {
  return readPublic<boolean>(async () => Boolean(await Blog.exists({ published: true })), false);
}

export async function getPublicPost(slug: string) {
  const alternative = slug.includes('-') ? slug.replace(/-/g, ' ') : slug.replace(/ /g, '-');
  const post = await readPublic<IBlog | null>(
    () => Blog.findOne({ slug: { $in: [slug, alternative] }, published: true }).lean().exec(),
    null,
  );
  return post ? Object.assign(post, { content: sanitizeArticle(post.content) }) : null;
}

export async function getRelatedPosts(post: IBlog, limit = 3) {
  const posts = await getPublicPosts();
  const others = posts.filter(item => String(item._id) !== String(post._id));
  const related = others.filter(item => item.category === post.category || item.tags?.some(tag => post.tags?.includes(tag)));
  return (related.length ? related : others).slice(0, limit);
}

/** Groups skills by category, preserving the admin-defined order. */
export function groupSkills(skills: PublicSkill[]) {
  const groups = new Map<string, string[]>();
  for (const skill of skills) groups.set(skill.category, [...(groups.get(skill.category) || []), skill.name]);
  return [...groups.entries()].map(([category, names]) => ({ category, names }));
}

export type PublicAchievement = Omit<IAchievement, keyof import('mongoose').Document | 'date'> & { _id: string; date: string };

export async function getPublicAchievements(): Promise<PublicAchievement[]> {
  const stored = await readPublic<PublicAchievement[]>(() => Achievement.find({}).sort({ date: -1 }).lean().exec(), []);
  return stored.length ? stored : (recognition as unknown as PublicAchievement[]);
}

export async function getPublicAchievement(slug: string) {
  return (await getPublicAchievements()).find(item => item.slug === slug) || null;
}

export async function getAchievementsForProject(slug: string) {
  return (await getPublicAchievements()).filter(item => item.project === slug);
}

/** Short award label per project slug, e.g. { msambizi: '2 awards' }. */
export async function getProjectAwardBadges() {
  const counts = new Map<string, number>();
  for (const item of await getPublicAchievements()) {
    if (item.kind === 'award' && item.project) counts.set(item.project, (counts.get(item.project) || 0) + 1);
  }
  return Object.fromEntries([...counts].map(([slug, count]) => [slug, count === 1 ? 'Award-winning' : `${count} awards`]));
}

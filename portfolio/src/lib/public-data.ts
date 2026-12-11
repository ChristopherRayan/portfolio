import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { profile, services, skills } from '@/content/profile';
import { projects } from '@/content/projects';
import { recognition } from '@/content/recognition';
import type { Achievement, Post, Profile, Project, Service, Skill } from '@/content/types';
import { sanitizeArticle } from './sanitize';

// All site content lives in files edited in the editor: src/content/*.ts and content/blog/*.md.
// There is no database; pages are built from these files.

export type PublicProfile = Profile;
export type PublicSkill = Skill;
export type PublicService = Service;
export type PublicAchievement = Achievement;
export type { Post, Project };

export async function getPublicProfile(): Promise<Profile> {
  return profile;
}

export async function getPublicProjects(): Promise<Project[]> {
  return projects;
}

export async function getFeaturedProjects(limit = 3) {
  const featured = projects.filter(project => project.featured);
  return (featured.length ? featured : projects).slice(0, limit);
}

export async function getPublicProject(slug: string) {
  return projects.find(project => project.slug === slug) || null;
}

export async function getPublicSkills(): Promise<Skill[]> {
  return skills;
}

export async function getPublicServices(): Promise<Service[]> {
  return services;
}

/** Groups skills by category, preserving their order in the content file. */
export function groupSkills(list: Skill[]) {
  const groups = new Map<string, string[]>();
  for (const skill of list) groups.set(skill.category, [...(groups.get(skill.category) || []), skill.name]);
  return [...groups.entries()].map(([category, names]) => ({ category, names }));
}

const byDateDesc = <T extends { date: string }>(a: T, b: T) => b.date.localeCompare(a.date);

export async function getPublicAchievements(): Promise<Achievement[]> {
  return [...recognition].sort(byDateDesc);
}

export async function getPublicAchievement(slug: string) {
  return recognition.find(item => item.slug === slug) || null;
}

export async function getAchievementsForProject(slug: string) {
  return (await getPublicAchievements()).filter(item => item.project === slug);
}

/** Short award label per project slug, e.g. { msambizi: '2 awards' }. */
export async function getProjectAwardBadges() {
  const counts = new Map<string, number>();
  for (const item of recognition) {
    if (item.kind === 'award' && item.project) counts.set(item.project, (counts.get(item.project) || 0) + 1);
  }
  return Object.fromEntries([...counts].map(([slug, count]) => [slug, count === 1 ? 'Award-winning' : `${count} awards`]));
}

// Blog posts: one Markdown file per post in content/blog/, named after its URL slug.
const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

function readPostFile(file: string, withContent: boolean): Post | null {
  const { data, content } = matter(fs.readFileSync(path.join(BLOG_DIR, file), 'utf8'));
  if (data.draft === true || !data.title) return null;
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date || '');
  return {
    slug: file.replace(/\.md$/, ''),
    title: String(data.title),
    excerpt: String(data.excerpt || ''),
    category: data.category ? String(data.category) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : undefined,
    coverImage: data.coverImage ? String(data.coverImage) : undefined,
    date,
    content: withContent ? sanitizeArticle(marked.parse(content, { async: false })) : undefined,
  };
}

function postFiles() {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs.readdirSync(BLOG_DIR).filter(file => file.endsWith('.md') && !file.startsWith('_'));
}

export async function getPublicPosts(): Promise<Post[]> {
  return postFiles().map(file => readPostFile(file, false)).filter((post): post is Post => !!post).sort(byDateDesc);
}

export async function hasPublishedPosts() {
  return (await getPublicPosts()).length > 0;
}

export async function getPublicPost(slug: string) {
  const file = postFiles().find(name => name.replace(/\.md$/, '') === slug);
  return file ? readPostFile(file, true) : null;
}

export async function getRelatedPosts(post: Post, limit = 3) {
  const others = (await getPublicPosts()).filter(item => item.slug !== post.slug);
  const related = others.filter(item => (item.category && item.category === post.category) || item.tags?.some(tag => post.tags?.includes(tag)));
  return (related.length ? related : others).slice(0, limit);
}

import type { MetadataRoute } from 'next';
import { getPublicAchievements, getPublicPosts, getPublicProjects } from '@/lib/public-data';
import { site } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/$/, '');
  const [projects, posts, recognition] = await Promise.all([getPublicProjects(), getPublicPosts(), getPublicAchievements()]);
  return [
    ...['', '/projects', '/recognition', '/about', '/contact', ...(posts.length ? ['/blog'] : [])].map(route => ({ url: `${base}${route}` })),
    ...projects.filter(project => project.slug).map(project => ({ url: `${base}/projects/${project.slug}`, lastModified: project.updatedAt })),
    ...recognition.map(item => ({ url: `${base}/recognition/${item.slug}` })),
    ...posts.map(post => ({ url: `${base}/blog/${post.slug}`, lastModified: post.updatedAt })),
  ];
}

import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';

export const revalidate = 3600;

const baseUrl = 'https://www.sesoris.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  // Data pages that live outside content/blog (static route, source-checked build).
  const statPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/blog/home-organization-statistics`, lastModified: '2026-12-06T00:00:00.000Z', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog/furniture-spending-statistics`, lastModified: '2026-12-12T00:00:00.000Z', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog/home-improvement-statistics`, lastModified: '2026-12-20T00:00:00.000Z', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog/moving-statistics`, lastModified: '2026-12-27T00:00:00.000Z', changeFrequency: 'monthly', priority: 0.7 },
  ];

  return [
    ...statPages,
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.dateModified ?? post.date).toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}

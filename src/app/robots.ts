import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/account/',
          '/cart/',
          '/checkout/',
          '/login/',
          '/register/',
          '/wishlist/',
        ],
      },
      // Bot AI dibuka sejak 2026-11-30 atas keputusan Syauqi (termasuk CCBot). Jangan pasang lagi
      // Disallow: / untuk bot AI; yang diblokir cuma path privat di bawah.
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'ClaudeBot',
          'Claude-SearchBot',
          'PerplexityBot',
          'Google-Extended',
          'Applebot-Extended',
          'CCBot',
        ],
        allow: '/',
        disallow: [
          '/api/',
          '/account/',
          '/cart/',
          '/checkout/',
          '/login/',
          '/register/',
          '/wishlist/',
        ],
      },
    ],
    sitemap: [
      'https://www.sesoris.com/sitemap.xml',
      'https://www.sesoris.com/blog/sitemap.xml',
    ],
  };
}

import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/private/',
          '/admin/',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: [
          '/api/',
          '/private/',
          '/admin/',
        ],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: [
          '/images/',
          '/_next/image',
        ],
        disallow: [
          '/api/',
        ],
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: [
          '/api/',
          '/private/',
          '/admin/',
        ],
      },
      {
        userAgent: [
          'Applebot',
          'FacebookBot',
        ],
        allow: ['/'],
        disallow: [
          '/api/',
          '/private/',
        ],
      },
      {
        userAgent: ['AhrefsBot', 'AhrefsSiteAudit'],
        allow: '/',
        disallow: ['/api/', '/private/', '/admin/'],
      },
      {
        // AI search/citation crawlers: allowed like Googlebot so answers
        // in AI search can cite the site (llms.txt invites this too).
        userAgent: [
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Perplexity-User',
          'ClaudeBot',
          'Claude-Web',
          'Meta-ExternalAgent',
          'Meta-ExternalFetcher',
          'Applebot-Extended',
          'Amazonbot',
          'YouBot',
        ],
        allow: '/',
        disallow: [
          '/api/',
          '/private/',
          '/admin/',
        ],
      },
      {
        // Training/scraper crawlers stay blocked.
        userAgent: [
          'GPTBot',
          'anthropic-ai',
          'cohere-ai',
          'CCBot',
          'Google-Extended',
          'Bytespider',
          'Diffbot',
          'omgili',
          'omgilibot',
          'Timpibot',
          'ImagesiftBot',
        ],
        disallow: '/',
      },
      {
        userAgent: [
          'SemrushBot',
          'MJ12bot',
          'DotBot',
          'BLEXBot',
        ],
        disallow: '/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

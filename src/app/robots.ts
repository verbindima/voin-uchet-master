import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://voin-uchet.vercel.app';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/download', '/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

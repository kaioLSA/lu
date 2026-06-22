import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/data/site';
import { buildLocalBusinessSchema, buildFaqSchema } from '@/utils/seo';

interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
}

/**
 * Meta tags dinâmicas, Open Graph, Twitter Card e dados estruturados (Schema.org).
 */
export function Seo({
  title = `${siteConfig.name} | ${siteConfig.role}`,
  description = siteConfig.description,
  path = '/',
}: SeoProps) {
  const url = `${siteConfig.url}${path}`;
  const ogImage = `${siteConfig.url}/og-image.jpg`;

  return (
    <Helmet>
      <html lang="pt-BR" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={siteConfig.shortName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={`${siteConfig.name} — ${siteConfig.role}`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Schema.org */}
      <script type="application/ld+json">{JSON.stringify(buildLocalBusinessSchema())}</script>
      <script type="application/ld+json">{JSON.stringify(buildFaqSchema())}</script>
    </Helmet>
  );
}

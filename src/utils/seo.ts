import { siteConfig } from '@/data/site';
import { services } from '@/data/services';
import { faqItems } from '@/data/faq';

/**
 * Schema.org — LocalBusiness para negócio local (rich results / SEO).
 */
export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteConfig.url}/#business`,
    name: siteConfig.shortName,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/og-image.jpg`,
    telephone: `+${siteConfig.whatsapp}`,
    priceRange: '$$$',
    areaServed: {
      '@type': 'City',
      name: siteConfig.city,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      addressCountry: 'BR',
    },
    founder: {
      '@type': 'Person',
      name: siteConfig.name,
      jobTitle: siteConfig.role,
    },
    sameAs: [siteConfig.instagram],
    makesOffer: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.shortDescription,
      },
    })),
  };
}

/**
 * Schema.org — FAQPage para rich snippets de perguntas frequentes.
 */
export function buildFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

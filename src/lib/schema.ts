import { getFeeById } from '@/data/fees';
import { PRACTITIONER } from '@/data/practitioner';
import type { ServiceItem } from '@/data/services';
import { SITE, SITE_URL } from '@/data/site';

export const PRACTICE_ID = `${SITE_URL}/#practice`;
export const PERSON_ID = `${SITE_URL}/about-us/#person`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': PRACTICE_ID,
    name: SITE.brandName,
    url: `${SITE_URL}/`,
    email: SITE.email,
    telephone: SITE.phoneE164,
    areaServed: [
      {
        '@type': 'Place',
        name: 'Wheelers Hill, Victoria, Australia',
      },
      {
        '@type': 'Country',
        name: 'Australia',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.suburb,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.postcode,
      addressCountry: SITE.country,
    },
    knowsLanguage: [...SITE.languages],
  };
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PRACTITIONER.fullName,
    jobTitle: PRACTITIONER.role,
    description: PRACTITIONER.titleClarification,
    worksFor: { '@id': PRACTICE_ID },
    knowsLanguage: [...SITE.languages],
    sameAs: [PRACTITIONER.orcidUrl],
    hasCredential: PRACTITIONER.qualifications.map((q) => ({
      '@type': 'EducationalOccupationalCredential',
      name: q.award,
      recognizedBy: {
        '@type': 'EducationalOrganization',
        name: q.institution,
      },
    })),
  };
}

export function serviceSchema(service: ServiceItem) {
  const offers = service.feeIds.map((feeId) => {
    const fee = getFeeById(feeId);
    return {
      '@type': 'Offer',
      name: fee.service,
      priceCurrency: 'AUD',
      price: String(fee.feeAud),
      url: `${SITE_URL}${service.href}`,
    };
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    url: `${SITE_URL}${service.href}`,
    provider: { '@id': PERSON_ID },
    serviceType: 'Clinical hypnotherapy and psychotherapy',
    areaServed: [
      { '@type': 'Place', name: 'Wheelers Hill, VIC (in person by appointment)' },
      { '@type': 'Country', name: 'Australia (online)' },
    ],
    availableLanguage: [...SITE.languages],
    offers: offers.length === 1 ? offers[0] : offers,
  };
}

export function breadcrumbSchema(items: readonly { label: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };
}

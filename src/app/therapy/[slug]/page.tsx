import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { PRIORITY_SERVICES } from '@/data/services';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRIORITY_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = PRIORITY_SERVICES.find((item) => item.slug === slug);
  if (!service) {
    return { title: 'Service not found — Evolving Mindz' };
  }
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: service.href,
    },
  };
}

export default async function PriorityServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = PRIORITY_SERVICES.find((item) => item.slug === slug);
  if (!service) {
    notFound();
  }
  return <ServicePageTemplate service={service} />;
}

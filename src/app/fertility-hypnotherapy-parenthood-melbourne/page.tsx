import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceById } from '@/data/services';

const service = getServiceById('fertility')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: service.href },
};

export default function FertilityServicePage() {
  return <ServicePageTemplate service={service} />;
}

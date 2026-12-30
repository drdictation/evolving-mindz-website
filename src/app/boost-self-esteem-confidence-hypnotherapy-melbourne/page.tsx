import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceById } from '@/data/services';

const service = getServiceById('confidence')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: service.href },
};

export default function ConfidenceServicePage() {
  return <ServicePageTemplate service={service} />;
}

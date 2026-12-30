import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceById } from '@/data/services';

const service = getServiceById('stress')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: service.href },
};

export default function StressServicePage() {
  return <ServicePageTemplate service={service} />;
}

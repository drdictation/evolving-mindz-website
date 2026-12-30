import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceById } from '@/data/services';

const service = getServiceById('life-coaching')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: service.href },
};

export default function LifeCoachingServicePage() {
  return <ServicePageTemplate service={service} />;
}

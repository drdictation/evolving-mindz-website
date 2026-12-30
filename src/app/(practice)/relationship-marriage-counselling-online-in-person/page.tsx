import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceById } from '@/data/services';

const service = getServiceById('couples')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: service.href },
};

export default function CouplesServicePage() {
  return <ServicePageTemplate service={service} />;
}

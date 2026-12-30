import type { Metadata } from 'next';
import { ComparisonHubTemplate } from '@/components/ComparisonHubTemplate';
import { COMPARISON_HUBS } from '@/data/services';

const hub = COMPARISON_HUBS.find((item) => item.slug === 'overcome-your-anxiety-depression')!;

export const metadata: Metadata = {
  title: hub.metaTitle,
  description: hub.metaDescription,
  alternates: { canonical: hub.href },
};

export default function AnxietyDepressionHubPage() {
  return <ComparisonHubTemplate hub={hub} />;
}

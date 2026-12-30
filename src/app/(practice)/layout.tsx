import { DraftBanner } from '@/components/DraftBanner';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { SHOW_DRAFT_BANNER } from '@/data/site';

export default function PracticeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-shell">
      {SHOW_DRAFT_BANNER ? <DraftBanner /> : null}
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </div>
  );
}

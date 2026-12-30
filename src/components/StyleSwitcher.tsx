import Link from 'next/link';
import { SHOW_DRAFT_BANNER } from '@/data/site';

export type ShowcaseVersion = 'v1' | 'v2' | 'v3';

interface StyleSwitcherProps {
  active: ShowcaseVersion;
}

const VERSIONS: readonly { id: ShowcaseVersion; label: string; href: string }[] = [
  { id: 'v1', label: 'V1 · Quiet Sanctuary', href: '/v1/' },
  { id: 'v2', label: 'V2 · Swiss Editorial', href: '/v2/' },
  { id: 'v3', label: 'V3 · Warm Magazine', href: '/v3/' },
];

export function StyleSwitcher({ active }: StyleSwitcherProps) {
  return (
    <div className="style-switcher-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <nav className="style-switcher" aria-label="Design version switcher">
        <div className="style-switcher-inner">
          <Link className="style-switcher-back" href="/">
            ← All 3 styles
          </Link>

          <ul className="style-switcher-list">
            {VERSIONS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="style-switcher-link"
                  aria-current={active === item.id ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {SHOW_DRAFT_BANNER ? (
            <span className="style-switcher-tag">Draft preview · Pending review</span>
          ) : null}
        </div>
      </nav>
    </div>
  );
}

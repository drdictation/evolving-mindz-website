'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/data/site';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About Me', href: '/about-us/' },
  { label: 'Therapy Services', href: '/therapy/' },
  { label: 'Fees & Appointments', href: '/fees/' },
  { label: 'FAQs', href: '/faq/' },
  { label: 'Contact', href: '/contact-us/' },
  { label: 'Book a Free Call', href: '/book/', isCta: true },
] as const;

function normalizePath(path: string): string {
  if (!path) return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export function SiteHeader() {
  const pathname = normalizePath(usePathname() || '/');
  const menuRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [supportsPopover, setSupportsPopover] = useState(true);
  const [fallbackOpen, setFallbackOpen] = useState(false);
  const [isWide, setIsWide] = useState(false);

  useEffect(() => {
    const hasPopover =
      typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');
    setSupportsPopover(hasPopover);

    const media = window.matchMedia('(min-width: 1020px)');
    const syncLayout = () => {
      const wide = media.matches;
      setIsWide(wide);
      const menu = menuRef.current;
      if (!menu) return;
      if (wide) {
        menu.removeAttribute('popover');
        setFallbackOpen(false);
      } else if (hasPopover) {
        menu.setAttribute('popover', 'auto');
      }
    };

    syncLayout();
    media.addEventListener('change', syncLayout);
    return () => media.removeEventListener('change', syncLayout);
  }, []);

  // Close popover or fallback menu on route change
  useEffect(() => {
    const menu = menuRef.current;
    if (menu && typeof menu.hidePopover === 'function') {
      try {
        if (menu.matches(':popover-open')) {
          menu.hidePopover();
        }
      } catch {
        // Ignore if not currently in popover mode
      }
    }
    setFallbackOpen(false);
  }, [pathname]);

  // Fallback Escape handler when Popover API is unavailable
  useEffect(() => {
    if (supportsPopover || !fallbackOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFallbackOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [supportsPopover, fallbackOpen]);

  const isActive = (href: string): boolean => {
    if (href === '/') return pathname === '/';
    return pathname === href || (href === '/therapy/' && pathname.startsWith('/therapy/'));
  };

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="header-utility">
        <div className="container header-utility-inner">
          <p>Wheelers Hill &amp; online across Australia · English &amp; Sinhala</p>
          <div className="header-utility-links">
            <Link href="/">Compare 3 styles</Link>
            <a href={SITE.phoneHref}>Call {SITE.phoneDisplay}</a>
            <Link href="/approach/">Approach</Link>
            <Link href="/location/">Clinic location</Link>
          </div>
        </div>
      </div>

      <div className="container header-inner">
        <Link className="site-logo" href="/">
          <span className="site-logo-name">{SITE.brandName}</span>
          <span className="site-logo-sub">{SITE.tagline}</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <button
            ref={buttonRef}
            className="menu-button"
            type="button"
            aria-controls="primary-site-menu"
            aria-expanded={!supportsPopover && !isWide ? fallbackOpen : undefined}
            {...(supportsPopover && !isWide
              ? { popoverTarget: 'primary-site-menu', popoverTargetAction: 'toggle' as const }
              : {})}
            onClick={
              !supportsPopover && !isWide ? () => setFallbackOpen((open) => !open) : undefined
            }
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="primary-site-menu"
            className={`site-menu${fallbackOpen ? ' is-fallback-open' : ''}`}
            {...(supportsPopover && !isWide ? { popover: 'auto' as const } : {})}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={'isCta' in item && item.isCta ? 'nav-cta' : undefined}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

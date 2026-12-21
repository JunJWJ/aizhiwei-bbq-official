import React from 'react';
import type { NavLinkItem, SocialLinkItem } from '../data/siteData';
import { useMobileMenu } from '../hooks/useMobileMenu';

export interface SiteHeaderProps {
  readonly englishMark: string;
  readonly chineseName: string;
  readonly navigation: readonly NavLinkItem[];
  readonly socialLinks: readonly SocialLinkItem[];
  readonly actionLabel: string;
  readonly actionHref: string;
  readonly phoneDisplay: string;
  readonly address: string;
}

export const SiteHeader: React.FC<Readonly<SiteHeaderProps>> = ({
  englishMark,
  chineseName,
  navigation,
  socialLinks,
  actionLabel,
  actionHref,
  phoneDisplay,
  address,
}) => {
  const { isOpen, toggle, close } = useMobileMenu();

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-translucent-paper/95 backdrop-blur-md border-b border-hairline-light">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 min-h-[76px] grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
          <a
            href="#top"
            className="inline-flex items-baseline gap-2.5 justify-self-start text-charcoal-ink hover:text-gochujang-terracotta transition-colors duration-200"
          >
            <span className="font-display text-[20px] md:text-[22px] font-bold tracking-[-0.04em]">
              {englishMark}
            </span>
            <span className="font-body text-[17px] md:text-[18px] font-semibold tracking-[0.04em]">
              {chineseName}
            </span>
          </a>

          <nav
            aria-label="主導覽列"
            className="hidden md:flex items-center justify-center gap-9"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-underline text-[13.5px] font-medium tracking-[0.04em] text-charcoal-ink hover:text-gochujang-terracotta transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <a
              href={actionHref}
              className="hidden md:inline-flex items-center gap-1.5 text-[13.5px] font-semibold tracking-[0.04em] text-charcoal-ink border-b border-charcoal-ink pb-0.5 hover:text-gochujang-terracotta hover:border-gochujang-terracotta transition-colors duration-200"
            >
              <span>{actionLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={toggle}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isOpen ? '關閉導覽選單' : '開啟導覽選單'}
              className="md:hidden w-12 h-12 border border-hairline-light inline-flex flex-col items-center justify-center gap-1.5 text-charcoal-ink hover:border-charcoal-ink transition-colors"
            >
              <span className="w-5 h-[1.5px] bg-current block" />
              <span className="w-5 h-[1.5px] bg-current block" />
            </button>
          </div>
        </div>
      </header>

      {isOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="行動版導覽選單"
          className="fixed inset-0 z-50 bg-charcoal-ink text-warm-sesame flex flex-col justify-between p-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-hairline-dark pb-5">
            <span className="font-display text-[20px] font-bold tracking-[-0.03em]">
              {englishMark} {chineseName}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="關閉導覽選單"
              className="w-12 h-12 border border-hairline-dark inline-flex items-center justify-center font-mono text-xl text-warm-sesame hover:border-warm-sesame transition-colors"
            >
              ×
            </button>
          </div>

          <nav aria-label="行動版主導覽" className="flex flex-col divide-y divide-hairline-dark my-auto">
            {navigation.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="py-5 flex items-baseline justify-between group"
              >
                <span className="flex items-baseline gap-4">
                  <span className="mono-eyebrow text-brushed-steel">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-[32px] font-semibold tracking-[-0.03em] text-warm-sesame group-hover:text-ember-coral transition-colors">
                    {item.label}
                  </span>
                </span>
                <span aria-hidden="true" className="font-mono text-lg text-brushed-steel">
                  ↗
                </span>
              </a>
            ))}
          </nav>

          <div className="border-t border-hairline-dark pt-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="mono-eyebrow text-warm-sesame/90 hover:text-ember-coral inline-flex items-center gap-1 transition-colors"
                >
                  <span>{social.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
            <a
              href={actionHref}
              onClick={close}
              className="min-h-[48px] px-6 py-3 rounded-pill bg-gochujang-terracotta text-warm-sesame inline-flex items-center justify-center gap-2 font-mono text-[13px] tracking-[0.06em] hover:bg-gochujang-deep transition-colors"
            >
              <span>撥打訂位專線 {phoneDisplay}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <p className="mono-eyebrow text-paper-muted text-center">{address}</p>
          </div>
        </div>
      )}
    </>
  );
};

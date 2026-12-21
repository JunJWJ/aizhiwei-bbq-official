import React from 'react';
import type { NavLinkItem, SocialLinkItem } from '../data/siteData';

export interface SiteFooterProps {
  readonly eyebrow: string;
  readonly sloganLineOne: string;
  readonly sloganLineTwo: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly englishMark: string;
  readonly chineseName: string;
  readonly tagline: string;
  readonly navigation: readonly NavLinkItem[];
  readonly socialLinks: readonly SocialLinkItem[];
  readonly address: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly hoursInline: string;
  readonly fineprintLeft: string;
  readonly fineprintRight: string;
}

export const SiteFooter: React.FC<Readonly<SiteFooterProps>> = ({
  eyebrow,
  sloganLineOne,
  sloganLineTwo,
  ctaLabel,
  ctaHref,
  englishMark,
  chineseName,
  tagline,
  navigation,
  socialLinks,
  address,
  phoneDisplay,
  phoneHref,
  hoursInline,
  fineprintLeft,
  fineprintRight,
}) => {
  return (
    <footer className="w-full bg-gochujang-terracotta text-warm-sesame">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-20 md:pt-28 pb-10">
        <div className="pb-16 border-b border-hairline-accent flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <p className="mono-eyebrow text-warm-sesame/80 mb-5">{eyebrow}</p>
            <h2 className="font-display font-bold text-[clamp(44px,8vw,120px)] leading-[0.9] tracking-[-0.045em]">
              <span className="block text-warm-sesame">{sloganLineOne}</span>
              <span className="block text-charcoal-ink mt-1">
                {sloganLineTwo}
              </span>
            </h2>
          </div>

          <a
            href={ctaHref}
            className="self-start lg:self-end min-h-[48px] px-8 py-3.5 rounded-pill bg-warm-sesame text-charcoal-ink inline-flex items-center justify-center gap-2 text-[14px] font-semibold tracking-[0.04em] hover:bg-charcoal-ink hover:text-warm-sesame transition-colors duration-200 active:-translate-y-px"
          >
            <span>{ctaLabel}</span>
            <span aria-hidden="true" className="font-mono">
              ↗
            </span>
          </a>
        </div>

        <div className="py-12 border-b border-hairline-accent grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="font-display text-[24px] font-bold tracking-[-0.03em] text-warm-sesame mb-2">
              {englishMark} {chineseName}
            </p>
            <p className="font-body text-[14.5px] text-warm-sesame/85 mb-5">
              {tagline}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mono-eyebrow text-warm-sesame/90 hover:text-charcoal-ink border-b border-hairline-accent hover:border-charcoal-ink pb-0.5 transition-colors"
                >
                  <span>{social.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2.5">
            <span className="mono-eyebrow text-warm-sesame/65 mb-1">
              EXPLORE
            </span>
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-body text-[14.5px] text-warm-sesame/90 hover:text-charcoal-ink transition-colors w-fit"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="mono-eyebrow text-warm-sesame/65 mb-1">
              LOCATION &amp; HOURS
            </span>
            <p className="font-body text-[14.5px] text-warm-sesame/90">
              {address}
            </p>
            <a
              href={phoneHref}
              className="font-display text-[18px] font-semibold text-warm-sesame hover:text-charcoal-ink transition-colors w-fit"
            >
              {phoneDisplay}
            </a>
            <p className="mono-eyebrow text-warm-sesame/75 mt-1">{hoursInline}</p>
          </div>

          <div className="lg:col-span-1 flex lg:justify-end">
            <a
              href="#top"
              aria-label="返回頁面頂端"
              className="w-12 h-12 rounded-full border border-hairline-accent inline-flex items-center justify-center font-mono text-lg text-warm-sesame hover:bg-warm-sesame hover:text-charcoal-ink hover:border-warm-sesame transition-colors duration-200"
            >
              ↑
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="mono-eyebrow text-warm-sesame/75">{fineprintLeft}</p>
          <p className="mono-eyebrow text-warm-sesame/75">{fineprintRight}</p>
        </div>
      </div>
    </footer>
  );
};

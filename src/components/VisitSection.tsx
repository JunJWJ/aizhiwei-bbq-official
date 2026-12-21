import React from 'react';
import type { StoreDetailRow, SocialLinkItem } from '../data/siteData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';

export interface VisitSectionProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly captionLeft: string;
  readonly captionRight: string;
  readonly details: readonly StoreDetailRow[];
  readonly socialLinks: readonly SocialLinkItem[];
  readonly primaryCtaLabel: string;
  readonly primaryCtaHref: string;
  readonly secondaryCtaLabel: string;
  readonly secondaryCtaHref: string;
}

export const VisitSection: React.FC<Readonly<VisitSectionProps>> = ({
  eyebrow,
  title,
  image,
  imageAlt,
  captionLeft,
  captionRight,
  details,
  socialLinks,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}) => {
  const { copiedId, copyText } = useCopyFeedback();

  return (
    <section
      id="visit"
      className="w-full bg-warm-sesame border-t border-hairline-light scroll-mt-20"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <figure className="border border-hairline-light bg-deep-paper">
            <div className="overflow-hidden aspect-[3/4]">
              <img
                src={image}
                alt={imageAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-4 py-3.5 border-t border-hairline-light flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-warm-sesame">
              <span className="mono-eyebrow text-muted-umber">
                {captionLeft}
              </span>
              <span className="text-[12.5px] font-medium text-charcoal-ink">
                {captionRight}
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <p className="mono-eyebrow text-gochujang-terracotta mb-4">
            {eyebrow}
          </p>

          <h2 className="font-display font-semibold text-[clamp(36px,5vw,68px)] leading-[1.02] tracking-[-0.04em] text-charcoal-ink mb-10">
            {title}
          </h2>

          <dl className="border-t border-hairline-light divide-y divide-hairline-light mb-10">
            {details.map((detail) => {
              const isCopied = copiedId === detail.id;

              return (
                <div
                  key={detail.id}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-baseline"
                >
                  <dt className="sm:col-span-3 mono-eyebrow text-muted-umber">
                    {detail.label}
                  </dt>

                  <dd className="sm:col-span-9 flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      {detail.lines.map((line) =>
                        detail.href ? (
                          <a
                            key={line}
                            href={detail.href}
                            className="block font-display text-[26px] font-semibold tracking-[-0.02em] text-gochujang-terracotta hover:text-charcoal-ink transition-colors"
                          >
                            {line}
                          </a>
                        ) : (
                          <p
                            key={line}
                            className="font-body text-[15.5px] leading-[1.65] text-charcoal-ink"
                          >
                            {line}
                          </p>
                        ),
                      )}
                    </div>

                    {detail.copyValue && (
                      <button
                        type="button"
                        onClick={() => copyText(detail.id, detail.copyValue!)}
                        className="min-h-[36px] px-3.5 py-1.5 border border-hairline-light mono-eyebrow text-muted-umber hover:border-charcoal-ink hover:text-charcoal-ink transition-colors"
                      >
                        {isCopied ? '已複製' : '複製'}
                      </button>
                    )}
                  </dd>
                </div>
              );
            })}

            <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-baseline">
              <dt className="sm:col-span-3 mono-eyebrow text-muted-umber">
                官方社群
              </dt>
              <dd className="sm:col-span-9 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-underline inline-flex items-baseline gap-1.5 font-body text-[15px] font-medium text-charcoal-ink hover:text-gochujang-terracotta transition-colors duration-200"
                  >
                    <span>{social.label}</span>
                    <span className="mono-eyebrow text-muted-umber normal-case tracking-[0.04em]">
                      {social.handle}
                    </span>
                    <span aria-hidden="true" className="font-mono text-[13px]">
                      ↗
                    </span>
                  </a>
                ))}
              </dd>
            </div>
          </dl>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <a
              href={primaryCtaHref}
              className="min-h-[48px] px-8 py-3.5 rounded-pill bg-charcoal-ink text-warm-sesame inline-flex items-center justify-center gap-2 text-[14px] font-medium tracking-[0.04em] hover:bg-gochujang-terracotta transition-colors duration-200 active:-translate-y-px"
            >
              <span>{primaryCtaLabel}</span>
              <span aria-hidden="true" className="font-mono">
                ↗
              </span>
            </a>

            <a
              href={secondaryCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-8 py-3.5 rounded-pill border border-charcoal-ink text-charcoal-ink inline-flex items-center justify-center gap-2 text-[14px] font-medium tracking-[0.04em] hover:bg-charcoal-ink hover:text-warm-sesame transition-colors duration-200 active:-translate-y-px"
            >
              <span>{secondaryCtaLabel}</span>
              <span aria-hidden="true" className="font-mono">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

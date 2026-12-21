import React from 'react';
import type { DiningGuideItem, PricingRowItem } from '../data/siteData';
import { useAccordion } from '../hooks/useAccordion';

export interface PricingGuideSectionProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly rows: readonly PricingRowItem[];
  readonly guides: readonly DiningGuideItem[];
}

export const PricingGuideSection: React.FC<
  Readonly<PricingGuideSectionProps>
> = ({ eyebrow, title, description, rows, guides }) => {
  const { isOpen, toggle } = useAccordion(guides[0]?.id ?? null);

  return (
    <section
      id="pricing"
      className="w-full bg-charcoal-ink text-warm-sesame border-t border-soft-charcoal scroll-mt-20"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="mono-eyebrow text-ember-coral mb-4">{eyebrow}</p>

          <h2 className="font-display font-semibold text-[clamp(36px,4.8vw,64px)] leading-[1.02] tracking-[-0.04em] text-warm-sesame mb-6">
            {title}
          </h2>

          <p className="font-body text-[15.5px] leading-[1.78] text-paper-muted max-w-[46ch] mb-10">
            {description}
          </p>

          <dl className="border-t border-hairline-dark divide-y divide-hairline-dark">
            {rows.map((row) => (
              <div
                key={row.label}
                className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6"
              >
                <dt className="mono-eyebrow text-brushed-steel shrink-0">
                  {row.label}
                </dt>
                <dd
                  className={`font-body text-[15px] sm:text-right ${
                    row.highlight
                      ? 'text-ember-coral font-medium'
                      : 'text-warm-sesame'
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7 border-t border-hairline-dark divide-y divide-hairline-dark">
          {guides.map((guide) => {
            const expanded = isOpen(guide.id);
            const panelId = `guide-panel-${guide.id}`;

            return (
              <div key={guide.id}>
                <button
                  type="button"
                  onClick={() => toggle(guide.id)}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  className="w-full py-6 md:py-7 flex items-center justify-between gap-6 text-left group min-h-[64px]"
                >
                  <span className="flex items-baseline gap-4 md:gap-5">
                    <span className="mono-eyebrow text-brushed-steel shrink-0">
                      {guide.index}
                    </span>
                    <span className="font-display font-medium text-[20px] sm:text-[24px] tracking-[-0.025em] text-warm-sesame group-hover:text-ember-coral transition-colors duration-200">
                      {guide.title}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`font-mono text-[26px] leading-none shrink-0 transition-transform duration-300 ease-editorial ${
                      expanded
                        ? 'rotate-45 text-gochujang-terracotta'
                        : 'text-warm-sesame group-hover:text-ember-coral'
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  id={panelId}
                  data-open={expanded}
                  className="accordion-panel"
                >
                  <div className="overflow-hidden">
                    <p className="font-body text-[15.5px] leading-[1.8] text-paper-muted pb-7 pl-9 md:pl-10 pr-4 max-w-[58ch]">
                      {guide.summary}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

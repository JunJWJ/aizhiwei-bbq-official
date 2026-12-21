import React from 'react';
import type { MenuPillarItem } from '../data/siteData';

export interface MenuHighlightsSectionProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
  readonly pillars: readonly MenuPillarItem[];
}

const OFFSET_MAP: Record<MenuPillarItem['offsetClass'], string> = {
  none: '',
  large: 'md:mt-24',
  medium: 'md:mt-14',
};

const ASPECT_MAP: Record<MenuPillarItem['aspectClass'], string> = {
  wide: 'aspect-[4/3] md:aspect-[1.16/1]',
  tall: 'aspect-[4/4] md:aspect-[0.88/1]',
};

export const MenuHighlightsSection: React.FC<
  Readonly<MenuHighlightsSectionProps>
> = ({ eyebrow, title, intro, pillars }) => {
  return (
    <section
      id="menu"
      className="w-full bg-warm-sesame border-t border-hairline-light scroll-mt-20"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-14 md:mb-20 border-b border-hairline-light">
          <div className="lg:col-span-8">
            <p className="mono-eyebrow text-gochujang-terracotta mb-4">
              {eyebrow}
            </p>
            <h2 className="font-display font-semibold text-[clamp(36px,5.4vw,76px)] leading-[0.98] tracking-[-0.045em] text-charcoal-ink">
              {title}
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="font-body text-[15px] leading-[1.75] text-muted-umber">
              {intro}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-16 md:gap-y-20 items-start">
          {pillars.map((pillar) => (
            <article
              key={pillar.id}
              className={`group ${OFFSET_MAP[pillar.offsetClass]}`}
            >
              <a
                href="#pricing"
                className="block relative overflow-hidden border border-hairline-light bg-deep-paper"
              >
                <div className={`overflow-hidden ${ASPECT_MAP[pillar.aspectClass]}`}>
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.035]"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-charcoal-ink text-warm-sesame inline-flex items-center justify-center font-mono text-base transition-transform duration-300 ease-editorial group-hover:-rotate-45 group-hover:bg-gochujang-terracotta"
                >
                  ↘
                </span>
              </a>

              <div className="mt-5 pt-4 border-t border-hairline-light">
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <span className="mono-eyebrow text-gochujang-terracotta">
                    {pillar.index} / {pillar.category}
                  </span>
                  <span className="mono-eyebrow text-muted-umber">
                    ALL-YOU-CAN-EAT
                  </span>
                </div>

                <h3 className="font-display font-semibold text-[clamp(24px,2.4vw,34px)] leading-[1.15] tracking-[-0.03em] text-charcoal-ink mb-3">
                  {pillar.title}
                </h3>

                <p className="font-body text-[15px] leading-[1.7] text-muted-umber max-w-[52ch] mb-4">
                  {pillar.description}
                </p>

                <p className="mono-eyebrow text-charcoal-ink/80 tracking-[0.06em] normal-case text-[12px]">
                  {pillar.items.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

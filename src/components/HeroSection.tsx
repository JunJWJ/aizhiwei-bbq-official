import React from 'react';

export interface HeroSectionProps {
  readonly eyebrow: string;
  readonly headlinePrimary: string;
  readonly headlineAccent: string;
  readonly description: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly metaNote: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly stampLines: readonly string[];
  readonly captionIndex: string;
  readonly captionTitle: string;
  readonly captionLocation: string;
}

export const HeroSection: React.FC<Readonly<HeroSectionProps>> = ({
  eyebrow,
  headlinePrimary,
  headlineAccent,
  description,
  ctaLabel,
  ctaHref,
  metaNote,
  image,
  imageAlt,
  stampLines,
  captionIndex,
  captionTitle,
  captionLocation,
}) => {
  return (
    <section className="w-full bg-warm-sesame">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 min-h-[calc(100dvh-110px)] py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col items-start">
          <p className="mono-eyebrow text-gochujang-terracotta mb-6">
            {eyebrow}
          </p>

          <h1 className="font-display font-bold text-[clamp(52px,7.2vw,108px)] leading-[0.94] tracking-[-0.045em] text-charcoal-ink mb-8">
            <span className="block">{headlinePrimary}</span>
            <span className="block text-gochujang-terracotta mt-1">
              {headlineAccent}
            </span>
          </h1>

          <p className="font-body text-[16px] md:text-[17px] leading-[1.75] text-muted-umber max-w-[48ch] mb-10">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <a
              href={ctaHref}
              className="min-h-[48px] px-8 py-3.5 rounded-pill bg-charcoal-ink text-warm-sesame inline-flex items-center justify-center gap-2.5 text-[14px] font-medium tracking-[0.04em] hover:bg-gochujang-terracotta transition-colors duration-200 active:-translate-y-px"
            >
              <span>{ctaLabel}</span>
              <span aria-hidden="true" className="font-mono">
                ↘
              </span>
            </a>

            <span className="mono-eyebrow text-muted-umber">{metaNote}</span>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[540px]">
            <div className="overflow-hidden rounded-oval aspect-square border border-hairline-light bg-deep-paper">
              <img
                src={image}
                alt={imageAlt}
                className="w-full h-full object-cover scale-[1.03]"
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute -top-3 left-0 sm:-left-5 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gochujang-terracotta text-warm-sesame flex flex-col items-center justify-center text-center p-3 -rotate-12 border border-hairline-accent"
            >
              {stampLines.map((line, idx) => (
                <React.Fragment key={line}>
                  <span className="font-mono text-[10px] tracking-[0.14em] leading-snug">
                    {line}
                  </span>
                  {idx < stampLines.length - 1 && (
                    <span className="w-7 h-px bg-hairline-accent my-1" />
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="mt-6 pt-3.5 border-t border-hairline-light flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="mono-eyebrow text-gochujang-terracotta">
                  {captionIndex}
                </span>
                <span className="text-[13px] font-medium text-charcoal-ink">
                  {captionTitle}
                </span>
              </div>
              <span className="mono-eyebrow text-muted-umber shrink-0">
                {captionLocation}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

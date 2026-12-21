import React from 'react';
import type { StoryMetricItem } from '../data/siteData';

export interface StorySectionProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  readonly figureCode: string;
  readonly figureTag: string;
  readonly metrics: readonly StoryMetricItem[];
}

export const StorySection: React.FC<Readonly<StorySectionProps>> = ({
  eyebrow,
  title,
  paragraphs,
  image,
  imageAlt,
  figureCode,
  figureTag,
  metrics,
}) => {
  return (
    <section
      id="story"
      className="w-full bg-warm-sesame border-t border-hairline-light scroll-mt-20"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <figure className="border border-hairline-light bg-deep-paper">
            <div className="overflow-hidden aspect-[3/4]">
              <img
                src={image}
                alt={imageAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-4 py-3 border-t border-hairline-light flex items-center justify-between gap-3 bg-warm-sesame">
              <span className="mono-eyebrow text-muted-umber">{figureCode}</span>
              <span className="mono-eyebrow text-charcoal-ink">{figureTag}</span>
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="mono-eyebrow text-gochujang-terracotta mb-4">{eyebrow}</p>

          <h2 className="font-display font-semibold text-[clamp(36px,5vw,68px)] leading-[1.02] tracking-[-0.04em] text-charcoal-ink mb-8">
            {title}
          </h2>

          <div className="space-y-5 max-w-[58ch] mb-12">
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-body text-[16px] leading-[1.78] text-muted-umber"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 border-t border-hairline-light pt-8">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <p
                  className={`font-display text-[clamp(32px,3.2vw,44px)] font-semibold tracking-[-0.04em] leading-none mb-2 ${
                    metric.accent
                      ? 'text-gochujang-terracotta'
                      : 'text-charcoal-ink'
                  }`}
                >
                  {metric.value}
                </p>
                <p className="text-[13px] text-muted-umber">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

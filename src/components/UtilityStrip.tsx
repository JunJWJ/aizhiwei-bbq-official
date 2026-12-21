import React from 'react';

export interface UtilityStripProps {
  readonly leftText: string;
  readonly rightText: string;
}

export const UtilityStrip: React.FC<Readonly<UtilityStripProps>> = ({
  leftText,
  rightText,
}) => {
  return (
    <div
      id="top"
      className="w-full bg-charcoal-ink text-warm-sesame border-b border-soft-charcoal"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 min-h-[34px] py-1.5 flex items-center justify-between gap-4">
        <p className="mono-eyebrow text-warm-sesame/90">{leftText}</p>
        <p className="mono-eyebrow text-brushed-steel hidden md:block">
          {rightText}
        </p>
      </div>
    </div>
  );
};

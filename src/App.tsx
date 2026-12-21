import React from 'react';
import { SITE_DATA } from './data/siteData';
import { UtilityStrip } from './components/UtilityStrip';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { MenuHighlightsSection } from './components/MenuHighlightsSection';
import { PricingGuideSection } from './components/PricingGuideSection';
import { VisitSection } from './components/VisitSection';
import { SiteFooter } from './components/SiteFooter';

export interface AppProps {
  readonly className?: string;
}

export const App: React.FC<Readonly<AppProps>> = ({ className = '' }) => {
  return (
    <div className={`min-h-[100dvh] flex flex-col bg-warm-sesame text-charcoal-ink ${className}`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-charcoal-ink focus:text-warm-sesame"
      >
        跳至主要內容
      </a>

      <UtilityStrip
        leftText={SITE_DATA.utilityStrip.leftText}
        rightText={SITE_DATA.utilityStrip.rightText}
      />

      <SiteHeader
        englishMark={SITE_DATA.brand.englishMark}
        chineseName={SITE_DATA.brand.chineseName}
        navigation={SITE_DATA.navigation}
        socialLinks={SITE_DATA.socialLinks}
        actionLabel={SITE_DATA.headerAction.label}
        actionHref={SITE_DATA.headerAction.href}
        phoneDisplay={SITE_DATA.brand.phoneDisplay}
        address={SITE_DATA.brand.address}
      />

      <main id="main-content" className="flex-1">
        <HeroSection
          eyebrow={SITE_DATA.hero.eyebrow}
          headlinePrimary={SITE_DATA.hero.headlinePrimary}
          headlineAccent={SITE_DATA.hero.headlineAccent}
          description={SITE_DATA.hero.description}
          ctaLabel={SITE_DATA.hero.ctaLabel}
          ctaHref={SITE_DATA.hero.ctaHref}
          metaNote={SITE_DATA.hero.metaNote}
          image={SITE_DATA.hero.image}
          imageAlt={SITE_DATA.hero.imageAlt}
          stampLines={SITE_DATA.hero.stampLines}
          captionIndex={SITE_DATA.hero.captionIndex}
          captionTitle={SITE_DATA.hero.captionTitle}
          captionLocation={SITE_DATA.hero.captionLocation}
        />

        <StorySection
          eyebrow={SITE_DATA.story.eyebrow}
          title={SITE_DATA.story.title}
          paragraphs={SITE_DATA.story.paragraphs}
          image={SITE_DATA.story.image}
          imageAlt={SITE_DATA.story.imageAlt}
          figureCode={SITE_DATA.story.figureCode}
          figureTag={SITE_DATA.story.figureTag}
          metrics={SITE_DATA.story.metrics}
        />

        <MenuHighlightsSection
          eyebrow={SITE_DATA.menu.eyebrow}
          title={SITE_DATA.menu.title}
          intro={SITE_DATA.menu.intro}
          pillars={SITE_DATA.menu.pillars}
        />

        <PricingGuideSection
          eyebrow={SITE_DATA.pricing.eyebrow}
          title={SITE_DATA.pricing.title}
          description={SITE_DATA.pricing.description}
          rows={SITE_DATA.pricing.rows}
          guides={SITE_DATA.pricing.guides}
        />

        <VisitSection
          eyebrow={SITE_DATA.visit.eyebrow}
          title={SITE_DATA.visit.title}
          image={SITE_DATA.visit.image}
          imageAlt={SITE_DATA.visit.imageAlt}
          captionLeft={SITE_DATA.visit.captionLeft}
          captionRight={SITE_DATA.visit.captionRight}
          details={SITE_DATA.visit.details}
          socialLinks={SITE_DATA.socialLinks}
          primaryCtaLabel={SITE_DATA.visit.primaryCta.label}
          primaryCtaHref={SITE_DATA.visit.primaryCta.href}
          secondaryCtaLabel={SITE_DATA.visit.secondaryCta.label}
          secondaryCtaHref={SITE_DATA.visit.secondaryCta.href}
        />
      </main>

      <SiteFooter
        eyebrow={SITE_DATA.footer.eyebrow}
        sloganLineOne={SITE_DATA.footer.sloganLineOne}
        sloganLineTwo={SITE_DATA.footer.sloganLineTwo}
        ctaLabel={SITE_DATA.footer.ctaLabel}
        ctaHref={SITE_DATA.footer.ctaHref}
        englishMark={SITE_DATA.brand.englishMark}
        chineseName={SITE_DATA.brand.chineseName}
        tagline={SITE_DATA.brand.tagline}
        navigation={SITE_DATA.navigation}
        socialLinks={SITE_DATA.socialLinks}
        address={SITE_DATA.brand.address}
        phoneDisplay={SITE_DATA.brand.phoneDisplay}
        phoneHref={SITE_DATA.brand.phoneHref}
        hoursInline={SITE_DATA.brand.hoursInline}
        fineprintLeft={SITE_DATA.footer.fineprintLeft}
        fineprintRight={SITE_DATA.footer.fineprintRight}
      />
    </div>
  );
};

export default App;

import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { QuotesSection } from '../sections/QuotesSection';
import { CountdownSection } from '../sections/CountdownSection';
import { FeaturedPostSection } from '../sections/FeaturedPostSection';
import { LatestPostsSection } from '../sections/LatestPostsSection';
import { VisitUsSection } from '../sections/VisitUsSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <QuotesSection />
      <CountdownSection />
      <FeaturedPostSection />
      <LatestPostsSection />
      <VisitUsSection />
    </>
  );
};


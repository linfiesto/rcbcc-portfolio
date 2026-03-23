import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { QuotesSection } from './sections/QuotesSection';
import { FeaturedPostSection } from './sections/FeaturedPostSection';
import { LatestPostsSection } from './sections/LatestPostsSection';
import { CountdownSection } from './sections/CountdownSection';
import { VisitUsSection } from './sections/VisitUsSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <QuotesSection />
        <CountdownSection />
        <FeaturedPostSection />
        <LatestPostsSection />
        <VisitUsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

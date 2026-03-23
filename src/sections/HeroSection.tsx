import React from 'react';
import { media } from '../config/media';

export const HeroSection: React.FC = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[600px] items-center justify-center bg-slate-900 text-slate-50"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${media.heroBackground})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgb(14 84 182 / 40%)' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6">
        <h1
          id="hero-heading"
          className="text-[42px] font-extrabold leading-[52px] tracking-tight sm:text-[52px] sm:leading-[64px] md:text-[65px] md:leading-[78px] font-light uppercase"
        >
          We live to praise Him
        </h1>
      </div>
    </section>
  );
};

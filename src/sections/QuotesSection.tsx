import React, { useEffect, useState } from 'react';
import { media } from '../config/media';

const quotes = [
  {
    id: 1,
    text: 'Do you mortify; do you make it your daily work; be always at it whilst you live; cease not a day from this work; be killing sin or it will be killing you.',
    author: 'John Owen',
  },
  {
    id: 2,
    text: 'Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that.',
    author: 'Martin Luther King, Jr.',
  },
  {
    id: 3,
    text: 'God cannot give us a happiness and peace apart from Himself, because it is not there. There is no such thing.',
    author: 'C. S. Lewis',
  },
];

export const QuotesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % quotes.length);
    }, 10000);

    return () => window.clearInterval(intervalId);
  }, []);

  const activeQuote = quotes[activeIndex];

  return (
    <section aria-labelledby="quotes-heading" className="relative py-12 text-slate-50">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${media.quotesBackground})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-4 text-center md:px-6">
        <h2
          id="quotes-heading"
          className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-200"
        >
          Witnesses to Grace
        </h2>
        <figure className="mt-6">
          <blockquote className="text-base leading-relaxed md:text-lg">
            &ldquo;{activeQuote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-sm font-semibold tracking-wide text-slate-200">
            {activeQuote.author}
          </figcaption>
        </figure>
        <div className="mt-6 flex justify-center gap-2">
          {quotes.map((quote, index) => (
            <button
              key={quote.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2 w-2 rounded-full border border-white/60 ${
                index === activeIndex ? 'bg-white' : 'bg-transparent'
              }`}
              aria-label={`Show quote ${index + 1}`}
              aria-pressed={index === activeIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

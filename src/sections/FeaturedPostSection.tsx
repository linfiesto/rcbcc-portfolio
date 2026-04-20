import React from 'react';
import { Link } from 'react-router-dom';
import { featuredArticle } from '../data/articles';

export const FeaturedPostSection: React.FC = () => {
  if (!featuredArticle) {
    return null;
  }

  return (
    <section aria-labelledby="featured-post-heading" className="bg-white py-12">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Featured Post
        </p>
        <h2
          id="featured-post-heading"
          className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
        >
          {featuredArticle.title}
        </h2>
        <p className="mt-4 text-sm text-slate-700 md:text-base">
          {featuredArticle.excerpt}
        </p>
        <p className="mt-6">
          <Link
            to={featuredArticle.path}
            className="inline-block bg-primary px-6 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            Read more
          </Link>
        </p>
      </div>
    </section>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data/articles';
import { formatArticleDate } from '../utils/articles';

export const ArticlesPage: React.FC = () => {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Resources</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Articles</h1>
        <p className="mt-3 text-sm text-slate-600">Latest posts and resources from RCBCC.</p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.id} className="overflow-hidden border border-slate-200 bg-white">
              <Link to={article.path} className="block">
                {article.thumbnail ? (
                  <img
                    src={article.thumbnail}
                    alt={article.title}
                    className="h-44 w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-44 items-center justify-center bg-slate-200 text-sm text-slate-600">
                    No thumbnail available
                  </div>
                )}
              </Link>
              <div className="p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">{article.author}</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">
                  <Link to={article.path} className="hover:text-primary">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-2 text-xs text-slate-500">
                  {formatArticleDate(article.publishedAt)} | {article.categories.join(', ')}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};


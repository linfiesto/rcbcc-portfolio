import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data/articles';
import { formatArticleDate } from '../utils/articles';

export const LatestPostsSection: React.FC = () => {
  const posts = articles.slice(0, 3);

  return (
    <section id="resources" aria-labelledby="latest-posts-heading" className="bg-slate-50 py-12">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <h2
          id="latest-posts-heading"
          className="text-xl font-semibold tracking-tight text-slate-900 md:text-2xl"
        >
          Latest Posts
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex h-full flex-col justify-between rounded-lg bg-white p-5 shadow-sm"
            >
              <header>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">
                  {post.author}
                </p>
                <h3 className="mt-3 text-sm font-semibold tracking-tight text-slate-900">
                  <Link to={post.path} className="hover:text-primary">
                    {post.title}
                  </Link>
                </h3>
              </header>
              <footer className="mt-4 text-xs text-slate-500">
                <p>{formatArticleDate(post.publishedAt)}</p>
                <p>{post.categories.join(', ')}</p>
              </footer>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <Link to="/articles" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
            View all posts
          </Link>
        </div>
      </div>
    </section>
  );
};

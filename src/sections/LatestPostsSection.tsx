import React from 'react';

type Post = {
  id: number;
  title: string;
  dateLabel: string;
  meta: string;
};

const posts: Post[] = [
  {
    id: 1,
    title: 'Biblical Spirituality',
    dateLabel: 'November 25th, 2017',
    meta: '0 Comments',
  },
  {
    id: 2,
    title: 'Behold the Crucified Messiah',
    dateLabel: 'November 25th, 2017',
    meta: '0 Comments',
  },
  {
    id: 3,
    title: 'Inter-church Relationship',
    dateLabel: 'March 19th, 2018',
    meta: '0 Comments',
  },
];

export const LatestPostsSection: React.FC = () => {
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
                  admin
                </p>
                <h3 className="mt-3 text-sm font-semibold tracking-tight text-slate-900">
                  {post.title}
                </h3>
              </header>
              <footer className="mt-4 text-xs text-slate-500">
                <p>{post.dateLabel}</p>
                <p>{post.meta}</p>
              </footer>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <button
            type="button"
            className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            View all posts
          </button>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { articles } from '../data/articles';
import { formatArticleDate } from '../utils/articles';

type WordPressPost = {
  title: { rendered: string };
  date: string;
  content: { rendered: string };
  excerpt: { rendered: string };
  link: string;
  _embedded?: {
    author?: Array<{ name: string }>;
    'wp:featuredmedia'?: Array<{ source_url: string }>;
    'wp:term'?: Array<Array<{ taxonomy: string; name: string }>>;
  };
};

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams();
  const location = useLocation();
  const article = useMemo(
    () => articles.find((entry) => entry.slug === slug || entry.path === location.pathname),
    [location.pathname, slug],
  );
  const [remotePost, setRemotePost] = useState<WordPressPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    const loadPost = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`http://rcbcc.net/wp-json/wp/v2/posts?slug=${slug}&_embed=1`);
        if (!response.ok) {
          throw new Error('Failed to load article');
        }
        const data = (await response.json()) as WordPressPost[];
        if (!isMounted) {
          return;
        }
        setRemotePost(data.length > 0 ? data[0] : null);
      } catch {
        if (isMounted) {
          setRemotePost(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadPost();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (!article && !isLoading) {
    return (
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h1 className="text-2xl font-semibold text-slate-900">Article not found</h1>
          <p className="mt-3 text-sm text-slate-600">The requested article route does not exist.</p>
          <Link to="/articles" className="mt-6 inline-block text-primary hover:underline">
            Back to all articles
          </Link>
        </div>
      </section>
    );
  }

  if (isLoading && !article) {
    return (
      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <p className="text-sm text-slate-600">Loading article...</p>
        </div>
      </section>
    );
  }

  const titleHtml = remotePost?.title.rendered ?? article?.title ?? 'Untitled article';
  const publishedAt = remotePost?.date ?? article?.publishedAt ?? '';
  const author = remotePost?._embedded?.author?.[0]?.name ?? article?.author ?? 'admin';
  const thumbnail = remotePost?._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? article?.thumbnail ?? null;
  const categories =
    remotePost?._embedded?.['wp:term']
      ?.flat()
      .filter((term) => term.taxonomy === 'category')
      .map((term) => term.name) ?? article?.categories ?? [];
  const contentHtml = remotePost?.content.rendered ?? `<p>${article?.excerpt ?? ''}</p>`;

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">{author}</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-slate-900" dangerouslySetInnerHTML={{ __html: titleHtml }} />
        <p className="mt-3 text-sm text-slate-500">
          {publishedAt ? formatArticleDate(publishedAt) : ''} {categories.length > 0 ? `| ${categories.join(', ')}` : ''}
        </p>
        {thumbnail ? (
          <img src={thumbnail} alt={article?.title ?? 'Article thumbnail'} className="mt-7 w-full rounded-sm object-cover" />
        ) : null}
        <article
          className="article-content mt-8 text-[16px] leading-8 text-slate-700"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/articles" className="inline-block px-2 py-2 text-sm font-semibold text-primary hover:underline">
            View all articles
          </Link>
        </div>
      </div>
    </section>
  );
};


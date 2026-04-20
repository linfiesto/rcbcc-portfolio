import React from 'react';
import { Link } from 'react-router-dom';
import { media } from '../config/media';

export const Header: React.FC = () => {
  return (
    <header className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-4 md:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={media.headerLogo}
              alt="RCBCC wordmark"
              className="h-8 w-auto"
              loading="lazy"
            />
          </div>
          <p className="hidden font-light tracking-wide text-slate-400 md:block">
            And now these three remain: faith, hope and love. But the greatest of these is love.
          </p>
        </div>
        <nav className="mt-6 border-t border-slate-200 pt-3" aria-label="Main navigation">
          <ul className="flex justify-center gap-10 text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-500 pb-4">
            <li>
              <Link to="/" className="border-b-2 border-primary pb-1 text-primary">
                Home
              </Link>
            </li>
            <li>
              <Link to="/articles" className="pb-1 hover:text-slate-700">
                Resources
              </Link>
            </li>
            <li>
              <a href="#sermons" className="pb-1 hover:text-slate-700">
                Sermons
              </a>
            </li>
            <li>
              <a href="#contact" className="pb-1 hover:text-slate-700">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

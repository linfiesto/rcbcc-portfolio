import React from 'react';
import { media } from '../config/media';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 md:flex-row md:px-6">
        <div className="flex items-center gap-3">
          <img
            src={media.footerLogo}
            alt="RCBCC church logo"
            className="h-8 w-auto"
            loading="lazy"
          />
          <span>Redeemer&apos;s Covenant Baptist Church of Cebu</span>
        </div>
        <span>© Copyright</span>
      </div>
    </footer>
  );
};

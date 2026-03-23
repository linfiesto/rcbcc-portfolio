import React from 'react';

export const VisitUsSection: React.FC = () => {
  return (
    <section id="contact" aria-labelledby="visit-us-heading" className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
        <h2
          id="visit-us-heading"
          className="text-xl font-semibold tracking-tight text-slate-900 md:text-2xl"
        >
          Visit us this Sunday
        </h2>
        <p className="mt-4 text-sm text-slate-700 md:text-base">
          Not forsaking our own assembling together, as is the habit of some, but encouraging one
          another; and all the more as you see the day drawing near.
        </p>
        <p className="mt-6 text-sm font-medium text-slate-800 md:text-base">
          Services start at 9:00 AM, 10:30 AM and 4:00 PM every Sunday.
        </p>
        <div className="mt-6">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            aria-label="Open map directions to Redeemer's Covenant Baptist Church of Cebu in a new tab"
          >
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
};

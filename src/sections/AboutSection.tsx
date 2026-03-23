import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section aria-labelledby="about-heading" className="bg-white py-12">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
        <h2
          id="about-heading"
          className="text-xl font-semibold tracking-tight text-slate-900 md:text-2xl"
        >
          Formerly <span className="text-primary">Sovereign Grace Bible Church</span> of Cebu
        </h2>
        <p className="mt-6 text-[15px] leading-relaxed text-slate-700">
          We started as a small group of believers meeting together for fellowship, and became a
          fully independent assembly in 1982. As a church, it is our constant aim to glorify God,
          and thus with His help would endeavor that our worship be solemn, reverential and filled
          with a holy kind of joy.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
          While the 1689 London Baptist Confession of Faith with revisions summarizes that which we
          believe the Bible teaches, our church constitution addresses matters that are of relevance
          to our legal existence — in view of being an ecclesiastical organization.
        </p>
      </div>
    </section>
  );
};

import React from 'react';
import { IconResolver } from './IconResolver';
import { ImageWithFallback } from './ImageWithFallback';

export function ClubCard({ club, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={(index % 4) * 65}
      className={`group overflow-hidden rounded-2xl border border-[#DCE3ED] bg-white soft-paper-shadow transition-all duration-200 hover:border-[#2349A8]/40 ${
        club.featured ? 'sm:col-span-2 lg:col-span-2 grid sm:grid-cols-2' : 'flex flex-col justify-between p-5'
      }`}
    >
      {club.featured && club.image ? (
        <>
          <div className="relative aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden">
            <ImageWithFallback
              src={club.image}
              alt={club.alt}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              fallbackTitle={club.name}
            />
          </div>
          <div className="flex flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                  style={{ backgroundColor: club.softBg, color: club.accent }}
                >
                  <IconResolver name={club.icon} className="h-3.5 w-3.5" />
                  <span>{club.category}</span>
                </span>
                <span className="text-[11px] font-semibold text-[#596579]">Illustrative Club</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-extrabold text-[#14234A]">
                {club.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#596579]">
                {club.description}
              </p>
            </div>
            <p className="mt-4 text-xs font-semibold text-[#2349A8]">
              Sample extracurricular pathway
            </p>
          </div>
        </>
      ) : (
        <>
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: club.softBg, color: club.accent }}
              >
                <IconResolver name={club.icon} className="h-5 w-5" />
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                style={{ backgroundColor: club.softBg, color: club.accent }}
              >
                {club.category}
              </span>
            </div>
            <h3 className="mt-4 font-heading text-lg font-extrabold text-[#14234A]">
              {club.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
              {club.description}
            </p>
          </div>
        </>
      )}
    </article>
  );
}

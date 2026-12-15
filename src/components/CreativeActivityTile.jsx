import React from 'react';
import { IconResolver } from './IconResolver';

export function CreativeActivityTile({ item, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 80}
      className="flex flex-col justify-between rounded-2xl border border-[#DCE3ED] p-5 soft-paper-shadow transition-transform duration-200 hover:-translate-y-0.5"
      style={{ backgroundColor: item.surface }}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-xs"
            style={{ color: item.accent }}
          >
            <IconResolver name={item.icon} className="h-5 w-5" />
          </span>
          <span
            aria-hidden="true"
            className="font-accent text-lg font-bold"
            style={{ color: item.accent }}
          >
            {item.annotation}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-lg font-extrabold text-[#14234A]">
          {item.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#596579]">
          {item.description}
        </p>
      </div>
    </article>
  );
}

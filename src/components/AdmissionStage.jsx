import React from 'react';
import { IconResolver } from './IconResolver';

export function AdmissionStage({ item, index }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 75}
      className="relative flex flex-col justify-between rounded-2xl border border-[#DCE3ED] bg-white p-5 soft-paper-shadow"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white font-heading text-sm font-extrabold"
            style={{ backgroundColor: item.accent }}
          >
            {item.stage}
          </span>
          <IconResolver name={item.icon} className="h-5 w-5 text-[#596579]" />
        </div>
        <h3 className="mt-4 font-heading text-base sm:text-lg font-extrabold text-[#14234A]">
          Stage {item.stage} — {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#596579]">
          {item.description}
        </p>
      </div>
    </div>
  );
}

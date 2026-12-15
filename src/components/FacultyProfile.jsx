import React from 'react';
import { Check } from 'lucide-react';
import { EducatorAvatar } from './EducatorAvatar';

export function FacultyProfile({ member, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={(index % 4) * 70}
      className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE3ED] bg-white soft-paper-shadow transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/4] overflow-hidden bg-[#E8F2FF]">
        <EducatorAvatar
          id={member.id}
          name={member.name}
          role={member.role}
          className="h-full w-full"
        />
        <span
          className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold shadow-xs"
          style={{ backgroundColor: member.softBg, color: member.accent }}
        >
          {member.subjectArea}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#596579]">
            Fictional Faculty Profile
          </p>
          <h3 className="mt-1 font-heading text-lg font-extrabold text-[#14234A]">
            {member.name}
          </h3>
          <p className="text-sm font-semibold text-[#2349A8]">{member.role}</p>

          <ul className="mt-3.5 space-y-1.5 border-t border-[#DCE3ED] pt-3">
            {member.focusAreas.map((focus) => (
              <li
                key={focus}
                className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-[#596579]"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: member.accent }}
                  aria-hidden="true"
                />
                <span>{focus}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

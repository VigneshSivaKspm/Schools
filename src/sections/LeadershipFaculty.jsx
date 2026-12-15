import React from 'react';
import { Quote } from 'lucide-react';
import {
  FACULTY_MANDATORY_NOTICE,
  FACULTY_PROFILES,
  PRINCIPAL_PROFILE,
} from '../data/faculty';
import { SectionHeading } from '../components/SectionHeading';
import { EducatorAvatar } from '../components/EducatorAvatar';
import { FacultyProfile } from '../components/FacultyProfile';
import { DemoNotice } from '../components/DemoNotice';

export function LeadershipFaculty() {
  return (
    <section
      id="faculty"
      aria-labelledby="faculty-heading"
      className="leo-section bg-[#E8F2FF]/45"
    >
      <div className="leo-container space-y-12">
        <SectionHeading
          label="13 / THE PEOPLE WHO INSPIRE LEARNING"
          title="Educators Who Make Learning Meaningful."
          description="Explore illustrative educational leadership and teaching roles that contribute to academic planning, student development and the school experience."
          titleId="faculty-heading"
        />

        {/* Featured Fictional Principal Profile */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[24px] border border-[#DCE3ED] bg-white p-6 sm:p-8 lg:p-10 elevated-card-shadow"
        >
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border-2 border-[#E8F2FF] aspect-[1/1] max-w-sm mx-auto bg-[#E8F2FF]">
              <EducatorAvatar
                id={PRINCIPAL_PROFILE.id}
                name={PRINCIPAL_PROFILE.name}
                role={PRINCIPAL_PROFILE.role}
                className="h-full w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF9EC] border border-[#FFE08A] px-3.5 py-1 text-xs font-bold text-[#A86E08]">
              <span>{PRINCIPAL_PROFILE.role}</span>
              <span>•</span>
              <span>Fictional Character</span>
            </div>

            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#14234A]">
              {PRINCIPAL_PROFILE.name}
            </h3>

            <Quote className="h-8 w-8 text-[#FFC94A]" aria-hidden="true" />

            <div className="space-y-3 type-body text-[#596579]">
              {PRINCIPAL_PROFILE.message.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <p className="text-xs font-medium text-[#596579] pt-2 border-t border-[#DCE3ED]">
              {PRINCIPAL_PROFILE.roleNote}
            </p>
          </div>
        </div>

        {/* 8 Fictional Faculty Profiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FACULTY_PROFILES.map((member, idx) => (
            <FacultyProfile key={member.id} member={member} index={idx} />
          ))}
        </div>

        <DemoNotice text={FACULTY_MANDATORY_NOTICE} variant="sky" />
      </div>
    </section>
  );
}

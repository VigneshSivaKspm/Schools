import React from 'react';
import { Check, FileText } from 'lucide-react';
import { ACADEMIC_DIVISIONS } from '../data/academics';
import {
  ADMISSION_NOTICES,
  ADMISSION_STAGES,
  SAMPLE_DOCUMENTS_CHECKLIST,
} from '../data/admissions';
import { THEME } from '../config/theme';
import { SectionHeading } from '../components/SectionHeading';
import { AdmissionStage } from '../components/AdmissionStage';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';

export function AdmissionInformation() {
  return (
    <section
      id="admissions"
      aria-labelledby="admissions-heading"
      className="leo-section bg-white"
    >
      <div className="leo-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            label="18 / BEGIN THE LEARNING JOURNEY"
            title="A New Beginning. A World of Possibilities."
            description="Explore an illustrative school admission journey designed to help families understand the stages involved in choosing an educational institution."
            titleId="admissions-heading"
          />
          <PrimaryButton href="#admission-enquiry" variant="highlight">
            Preview Admission Enquiry
          </PrimaryButton>
        </div>

        {/* Sample Admission Availability (Illustrative Divisions — no seat claims) */}
        <div className="rounded-[24px] border border-[#DCE3ED] bg-[#E8F2FF]/60 p-6 sm:p-8">
          <h3 className="font-heading text-lg font-extrabold text-[#14234A]">
            Illustrative Educational Divisions
          </h3>
          <p className="mt-1 text-sm text-[#596579]">
            Shown for website demonstration only. Actual grade availability and intake capacity must be verified with a real school.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {ACADEMIC_DIVISIONS.map((div) => {
              const palette =
                THEME.divisionColors[div.colorToken] || THEME.divisionColors.primary;
              return (
                <span
                  key={div.id}
                  className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-bold text-[#14234A]"
                  style={{ borderColor: palette.border }}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: palette.accent }}
                    aria-hidden="true"
                  />
                  <span>{div.division}</span>
                  <span className="text-xs font-semibold text-[#596579]">
                    ({div.gradeRange})
                  </span>
                </span>
              );
            })}
          </div>
        </div>

        {/* 5 Illustrative Admission Stages */}
        <div>
          <h3 className="font-heading text-xl font-extrabold text-[#14234A] mb-5">
            Five Illustrative Admission Stages
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ADMISSION_STAGES.map((stage, idx) => (
              <AdmissionStage key={stage.stage} item={stage} index={idx} />
            ))}
          </div>
        </div>

        {/* Sample Documents Checklist & Fee Notice */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-[#DCE3ED] bg-[#FFF9EC] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#14234A]">
              <FileText className="h-5 w-5 text-[#2349A8]" aria-hidden="true" />
              <h3 className="font-heading text-lg font-extrabold">
                Sample Admission Documents Checklist
              </h3>
            </div>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SAMPLE_DOCUMENTS_CHECKLIST.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#202B40]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#28775C]"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-semibold text-[#596579]">
              {ADMISSION_NOTICES.documentNotice}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#DCE3ED] bg-[#EBF8F2] p-6 sm:p-7">
            <div>
              <h3 className="font-heading text-lg font-extrabold text-[#14234A]">
                Admission Fees &amp; Eligibility Notice
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#202B40]">
                {ADMISSION_NOTICES.feeNotice}
              </p>
            </div>
            <div className="mt-6">
              <DemoNotice
                text="No school fee structures or seat availability promises are published on this demonstration website."
                variant="mint"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

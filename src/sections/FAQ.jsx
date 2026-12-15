import React from 'react';
import { FAQS } from '../data/faqs';
import { SectionHeading } from '../components/SectionHeading';
import { FAQAccordion } from '../components/FAQAccordion';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { NotebookDoodlePanel } from '../components/EducationalIllustration';

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="leo-section bg-white"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up">
            <SectionHeading
              label="20 / PARENT QUESTIONS"
              title="Answers for the Journey Ahead."
              description="Clear, transparent answers explaining the illustrative nature of this LEO International School demonstration website."
              titleId="faq-heading"
            />

            <div className="overflow-hidden rounded-[24px] border border-[#DCE3ED] aspect-[4/3] soft-paper-shadow">
              <ImageWithFallback
                src="/assets/images/facilities/library.jpg"
                alt="Illustrative photograph of a sunlit school library and reading area"
                className="h-full w-full"
                fallbackTitle="School Information Centre"
              />
            </div>

            <div className="hidden lg:flex items-center gap-4 rounded-2xl border border-[#DCE3ED] bg-[#FFF9EC] p-4">
              <NotebookDoodlePanel className="w-24 h-auto shrink-0" />
              <p className="text-xs sm:text-sm font-medium text-[#596579]">
                All academic, facility, fee and admission questions below clarify demonstration scope and child-privacy boundaries.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="80">
            <FAQAccordion faqs={FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}

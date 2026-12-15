import React from 'react';
import { Compass, School, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AdmissionPreview } from '../components/AdmissionPreview';

export function AdmissionEnquiry({ preselectedDivision }) {
  return (
    <section
      id="admission-enquiry"
      aria-labelledby="admission-enquiry-heading"
      className="leo-section bg-[#E8F2FF]/70 pattern-dot-grid"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          label="19 / EXPLORE YOUR CHILD'S LEARNING JOURNEY"
          title="The First Step Towards New Possibilities."
          description="Preview how a school admission enquiry interface may help families explore academic divisions, educational interests and campus-related information."
          titleId="admission-enquiry-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Panel */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            <div className="overflow-hidden rounded-[24px] border-4 border-white bg-white elevated-card-shadow aspect-[7/6]">
              <ImageWithFallback
                src="/assets/images/admissions/admissions-learning.jpg"
                alt="Illustrative photograph of students participating in a supervised classroom learning activity"
                className="h-full w-full"
                fallbackTitle="Exploring Learning Pathways"
              />
            </div>

            <div className="rounded-2xl border border-[#DCE3ED] bg-white p-5 sm:p-6 space-y-3">
              <p className="font-accent text-2xl font-bold text-[#2349A8]">
                “Every journey begins with a question.”
              </p>

              <ul className="space-y-2.5 pt-1">
                <li className="flex items-center gap-3 text-sm font-bold text-[#14234A]">
                  <Compass className="h-4 w-4 text-[#2349A8]" aria-hidden="true" />
                  <span>Explore Academic Programmes</span>
                </li>
                <li className="flex items-center gap-3 text-sm font-bold text-[#14234A]">
                  <School className="h-4 w-4 text-[#28775C]" aria-hidden="true" />
                  <span>Discover Campus Facilities</span>
                </li>
                <li className="flex items-center gap-3 text-sm font-bold text-[#14234A]">
                  <CheckCircle2 className="h-4 w-4 text-[#A86E08]" aria-hidden="true" />
                  <span>Understand the Admission Journey</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Panel: Interactive Privacy-Protected Demo Interface */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <AdmissionPreview preselectedDivision={preselectedDivision} />
          </div>
        </div>
      </div>
    </section>
  );
}

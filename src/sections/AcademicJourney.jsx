import React from 'react';
import { ACADEMIC_DIVISIONS, CURRICULUM_MANDATORY_NOTICE } from '../data/academics';
import { SectionHeading } from '../components/SectionHeading';
import { AcademicJourneyViewer } from '../components/AcademicJourneyViewer';
import { DemoNotice } from '../components/DemoNotice';

export function AcademicJourney({
  selectedDivisionId,
  onSelectDivision,
  onExploreProgramme,
}) {
  return (
    <section
      id="academics"
      aria-labelledby="academics-heading"
      className="leo-section bg-[#E8F2FF]/60 pattern-dot-grid"
    >
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            label="02 / ACADEMIC PROGRAMMES"
            title="Growing at Every Stage."
            description="Explore an illustrative learning journey designed around the changing educational, personal and developmental needs of students."
            titleId="academics-heading"
          />
          <p className="font-accent text-2xl font-bold text-[#2349A8] shrink-0" aria-hidden="true">
            Kindergarten to Grade XII
          </p>
        </div>

        <div data-aos="fade-up">
          <AcademicJourneyViewer
            divisions={ACADEMIC_DIVISIONS}
            selectedId={selectedDivisionId}
            onSelect={onSelectDivision}
            onExploreProgramme={onExploreProgramme}
          />
        </div>

        <DemoNotice text={CURRICULUM_MANDATORY_NOTICE} variant="sky" />
      </div>
    </section>
  );
}

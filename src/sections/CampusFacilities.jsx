import React from 'react';
import { BRAND } from '../config/brand';
import { CAMPUS_FACILITIES, FACILITIES_MANDATORY_NOTICE } from '../data/facilities';
import { SectionHeading } from '../components/SectionHeading';
import { FacilityExplorer } from '../components/FacilityExplorer';
import { DemoNotice } from '../components/DemoNotice';

export function CampusFacilities() {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="leo-section bg-[#FFF9EC]/70"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          label="05 / OUR LEARNING ENVIRONMENT"
          title="A Campus Built for Discovery."
          description="Explore illustrative campus environments designed around academic learning, creativity, student comfort and meaningful school experiences."
          titleId="facilities-heading"
        />

        <div data-aos="fade-up">
          <FacilityExplorer
            facilities={CAMPUS_FACILITIES}
            categories={BRAND.facilityCategories}
          />
        </div>

        <DemoNotice text={FACILITIES_MANDATORY_NOTICE} variant="neutral" />
      </div>
    </section>
  );
}

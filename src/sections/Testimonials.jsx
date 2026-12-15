import React from 'react';
import { TESTIMONIALS, TESTIMONIALS_INTRO } from '../data/testimonials';
import { SectionHeading } from '../components/SectionHeading';
import { TestimonialCarousel } from '../components/TestimonialCarousel';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="leo-section bg-[#EAE7FA]/60"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          label="17 / THE SCHOOL COMMUNITY"
          title="Learning Through Different Perspectives."
          description={TESTIMONIALS_INTRO}
          align="center"
          titleId="testimonials-heading"
        />

        <div className="mx-auto max-w-4xl" data-aos="fade-up">
          <TestimonialCarousel testimonials={TESTIMONIALS} />
        </div>
      </div>
    </section>
  );
}

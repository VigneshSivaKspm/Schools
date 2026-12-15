import React from 'react';
import { DAILY_SCHEDULE, DAILY_SCHEDULE_NOTICE } from '../data/dailySchedule';
import { SectionHeading } from '../components/SectionHeading';
import { SchoolDayTimeline } from '../components/SchoolDayTimeline';
import { DemoNotice } from '../components/DemoNotice';

export function DayAtLEO() {
  return (
    <section
      id="day-at-leo"
      aria-labelledby="day-at-leo-heading"
      className="leo-section bg-white pattern-notebook-lines"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          label="06 / THE SCHOOL EXPERIENCE"
          title="Every Day Is an Opportunity to Grow."
          description="Explore an illustrative school day that balances academic learning, creative activities, physical movement and social experiences."
          annotation="A Day Full of Possibilities"
          align="center"
          titleId="day-at-leo-heading"
        />

        <SchoolDayTimeline schedule={DAILY_SCHEDULE} />

        <div className="flex justify-center">
          <DemoNotice text={DAILY_SCHEDULE_NOTICE} variant="sky" />
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { DISCOVERY_ACTIVITIES } from '../data/discoveryActivities';
import { SectionHeading } from '../components/SectionHeading';
import { DiscoveryLabViewer } from '../components/DiscoveryLabViewer';
import { DemoNotice } from '../components/DemoNotice';

export function DiscoveryLab() {
  const [selectedId, setSelectedId] = useState(DISCOVERY_ACTIVITIES[0].id);

  return (
    <section
      id="discovery-lab"
      aria-labelledby="discovery-lab-heading"
      className="leo-section bg-[#EAE7FA]/65"
    >
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            label="04 / FUTURE-READY LEARNING"
            title="Imagine. Experiment. Discover."
            description="Explore educational activity concepts that encourage students to develop curiosity, creativity, logical thinking and responsible technological awareness."
            annotation="The Discovery Lab — Keep wondering!"
            titleId="discovery-lab-heading"
          />
        </div>

        <div data-aos="fade-up">
          <DiscoveryLabViewer
            activities={DISCOVERY_ACTIVITIES}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        <DemoNotice
          text="All Discovery Lab activities and laboratory previews represent illustrative educational concepts and not an operating school facility."
          variant="neutral"
        />
      </div>
    </section>
  );
}

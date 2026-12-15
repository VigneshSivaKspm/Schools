import React, { useState } from 'react';
import { LEARNING_METHODS } from '../data/learningMethods';
import { SectionHeading } from '../components/SectionHeading';
import { LearningMethodViewer } from '../components/LearningMethodViewer';

export function LearningMethodology() {
  const [selectedMethodId, setSelectedMethodId] = useState(LEARNING_METHODS[0].id);

  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className="leo-section bg-white"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          label="03 / HOW WE LEARN"
          title={
            <>
              Beyond Textbooks.
              <br />
              Beyond Memorisation.
            </>
          }
          description="Meaningful education involves understanding concepts, asking questions, applying knowledge and developing the confidence to explore unfamiliar ideas."
          annotation="Learning happens everywhere."
          titleId="methodology-heading"
        />

        <LearningMethodViewer
          methods={LEARNING_METHODS}
          selectedId={selectedMethodId}
          onSelect={setSelectedMethodId}
        />
      </div>
    </section>
  );
}

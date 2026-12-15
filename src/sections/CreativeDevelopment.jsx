import React from 'react';
import { CREATIVE_ACTIVITIES } from '../data/creativeActivities';
import { SectionHeading } from '../components/SectionHeading';
import { CreativeActivityTile } from '../components/CreativeActivityTile';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function CreativeDevelopment() {
  return (
    <section
      id="creative-arts"
      aria-labelledby="creative-heading"
      className="leo-section bg-[#FFF9EC]"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              label="08 / THE CREATIVE SIDE OF LEARNING"
              title="Every Child Has a Way to Create."
              description="Creative activities can encourage imagination, self-expression, communication and the confidence to explore different ideas."
              annotation="Where imagination takes shape"
              titleId="creative-heading"
            />
          </div>

          {/* Creative Classroom Collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-3.5" data-aos="fade-up">
            <div className="col-span-7 overflow-hidden rounded-2xl border-2 border-white shadow-md aspect-[4/3]">
              <ImageWithFallback
                src="/assets/images/creative-arts/creative-music.jpg"
                alt="Illustrative photograph of students exploring musical instruments in a school music room"
                className="h-full w-full"
                fallbackTitle="Music & Rhythm"
              />
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-3.5">
              <div className="overflow-hidden rounded-2xl border-2 border-white shadow-md">
                <ImageWithFallback
                  src="/assets/images/creative-arts/creative-art-studio.jpg"
                  alt="Illustrative photograph of students painting in an art studio"
                  className="h-full w-full"
                  fallbackTitle="Visual Arts"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border-2 border-white shadow-md">
                <ImageWithFallback
                  src="/assets/images/creative-arts/creative-dance-theatre.jpg"
                  alt="Illustrative photograph of a school cultural dance and theatre rehearsal"
                  className="h-full w-full"
                  fallbackTitle="Dance & Theatre"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 6 Creative Learning Areas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CREATIVE_ACTIVITIES.map((item, idx) => (
            <CreativeActivityTile key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import { CLUB_CATEGORIES, STUDENT_CLUBS } from '../data/clubs';
import { SectionHeading } from '../components/SectionHeading';
import { CategoryTabs } from '../components/CategoryTabs';
import { ClubCard } from '../components/ClubCard';
import { DemoNotice } from '../components/DemoNotice';

export function StudentClubs() {
  const [selectedCategory, setSelectedCategory] = useState(CLUB_CATEGORIES[0]);

  const filteredClubs = useMemo(() => {
    if (selectedCategory === 'All Clubs') return STUDENT_CLUBS;
    return STUDENT_CLUBS.filter((club) => club.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="clubs"
      aria-labelledby="clubs-heading"
      className="leo-section bg-white"
    >
      <div className="leo-container space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            label="09 / LEARNING BEYOND LESSONS"
            title="More Ways to Explore."
            description="School clubs and extracurricular activities can provide opportunities for students to discover interests, develop skills and participate in collaborative experiences."
            annotation="Find Your Passion"
            titleId="clubs-heading"
          />
        </div>

        <CategoryTabs
          categories={CLUB_CATEGORIES}
          activeCategory={selectedCategory}
          onSelect={setSelectedCategory}
          ariaLabel="Filter illustrative student clubs by category"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredClubs.map((club, index) => (
            <ClubCard key={club.id} club={club} index={index} />
          ))}
        </div>

        <DemoNotice
          text="All 12 student clubs and categories are static demonstration examples and do not represent active student organisations or memberships."
          variant="sky"
        />
      </div>
    </section>
  );
}

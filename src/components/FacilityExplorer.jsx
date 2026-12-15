import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { CategoryTabs } from './CategoryTabs';
import { IconResolver } from './IconResolver';
import { ImageWithFallback } from './ImageWithFallback';

export function FacilityExplorer({ facilities, categories }) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedFacilityId, setSelectedFacilityId] = useState(facilities[0].id);

  const filteredFacilities = useMemo(() => {
    if (selectedCategory === 'All Spaces') return facilities;
    return facilities.filter((f) => f.category === selectedCategory);
  }, [facilities, selectedCategory]);

  const activeFacility =
    filteredFacilities.find((f) => f.id === selectedFacilityId) ||
    filteredFacilities[0] ||
    facilities[0];

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const nextList =
      category === 'All Spaces'
        ? facilities
        : facilities.filter((f) => f.category === category);
    if (nextList.length) {
      setSelectedFacilityId(nextList[0].id);
    }
  };

  return (
    <div className="space-y-6">
      <CategoryTabs
        categories={categories}
        activeCategory={selectedCategory}
        onSelect={handleCategoryChange}
        ariaLabel="Filter campus facilities by category"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Featured Facility Photography + Details */}
        <div
          key={activeFacility.id}
          className="lg:col-span-7 rounded-[24px] border border-[#DCE3ED] bg-white p-4 sm:p-6 soft-paper-shadow animate-subtle-fade"
        >
          <div className="relative overflow-hidden rounded-2xl aspect-[16/11] border border-[#DCE3ED]">
            <ImageWithFallback
              src={activeFacility.mainImage}
              alt={activeFacility.alt}
              className="h-full w-full"
              fallbackTitle={activeFacility.name}
              fallbackCaption="Illustrative Campus Facility"
            />
            <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#14234A] shadow-xs">
              <IconResolver name={activeFacility.icon} className="h-3.5 w-3.5 text-[#2349A8]" />
              <span>{activeFacility.category}</span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2349A8]">
                <span>Facility {activeFacility.number}</span>
                <span>•</span>
                <span>Illustrative Example</span>
              </div>
              <h3 className="mt-1 font-heading font-extrabold type-facility-title text-[#14234A]">
                {activeFacility.name}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#596579]">
                {activeFacility.description}
              </p>

              <ul className="mt-3.5 space-y-1.5">
                {activeFacility.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#202B40]">
                    <Check className="h-4 w-4 shrink-0 text-[#28775C]" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-4">
              <div className="overflow-hidden rounded-xl border border-[#DCE3ED] aspect-[4/3]">
                <ImageWithFallback
                  src={activeFacility.supportingImage}
                  alt={`Supporting view related to ${activeFacility.name}`}
                  className="h-full w-full"
                  fallbackTitle={activeFacility.name}
                />
              </div>
              <p className="mt-1.5 text-[11px] font-medium text-[#596579] text-center">
                Supporting activity preview
              </p>
            </div>
          </div>
        </div>

        {/* Right: Interactive Facility Selector List (all 12 accessible cleanly) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
          {filteredFacilities.map((facility) => {
            const isSelected = facility.id === activeFacility.id;
            return (
              <button
                key={facility.id}
                type="button"
                onClick={() => setSelectedFacilityId(facility.id)}
                aria-pressed={isSelected}
                className={`flex min-h-[54px] items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#2349A8] bg-[#E8F2FF] shadow-xs'
                    : 'border-[#DCE3ED] bg-white hover:border-[#3565D9]/50 hover:bg-[#FFF9EC]/50'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isSelected
                      ? 'bg-[#2349A8] text-white'
                      : 'bg-[#E8F2FF] text-[#2349A8]'
                  }`}
                >
                  <IconResolver name={facility.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-sm font-extrabold text-[#14234A] truncate">
                      {facility.number}. {facility.name}
                    </span>
                  </div>
                  <p className="text-xs text-[#596579] truncate">{facility.category}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

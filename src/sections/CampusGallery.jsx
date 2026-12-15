import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import { SectionHeading } from '../components/SectionHeading';
import { CategoryTabs } from '../components/CategoryTabs';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { DemoNotice } from '../components/DemoNotice';

export function CampusGallery() {
  const [selectedCategory, setSelectedCategory] = useState(GALLERY_CATEGORIES[0]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All Moments') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="leo-section bg-white"
    >
      <div className="leo-container space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            label="16 / MOMENTS OF LEARNING"
            title="A Little Glimpse Into School Life."
            description="Explore illustrative moments of classroom learning, creative activities, sports, collaboration and everyday school experiences."
            titleId="gallery-heading"
          />
          <DemoNotice
            text="All images shown are illustrative school-life demonstration photography."
            variant="sky"
          />
        </div>

        <CategoryTabs
          categories={GALLERY_CATEGORIES}
          activeCategory={selectedCategory}
          onSelect={(cat) => {
            setSelectedCategory(cat);
            setLightboxIndex(null);
          }}
          ariaLabel="Filter campus life gallery"
        />

        {/* Editorial Photo Mosaic */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredItems.map((item, idx) => {
            const aspectClass =
              item.aspect === 'portrait'
                ? 'aspect-[3/4]'
                : item.aspect === 'square'
                ? 'aspect-square'
                : 'aspect-[4/3]';

            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-[#DCE3ED] bg-[#E8F2FF] text-left soft-paper-shadow cursor-pointer"
                  aria-label={`Open gallery lightbox for ${item.title}`}
                >
                  <div className={`w-full ${aspectClass}`}>
                    <ImageWithFallback
                      src={item.src}
                      alt={item.alt}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      fallbackTitle={item.title}
                    />
                  </div>

                  {/* Minimal Caption Overlay */}
                  <div className="flex items-center justify-between gap-2 bg-white px-4 py-3 border-t border-[#DCE3ED]">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#2349A8]">
                        {item.category}
                      </p>
                      <h3 className="font-heading text-sm font-extrabold text-[#14234A] truncate">
                        {item.title}
                      </h3>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F2FF] text-[#2349A8] group-hover:bg-[#2349A8] group-hover:text-white transition-colors">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}

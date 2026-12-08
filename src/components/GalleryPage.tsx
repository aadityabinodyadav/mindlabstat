import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  filterGalleryPhotos,
  type GalleryCategory,
} from '../data/schoolData';
import { CampusImage } from './CampusImage';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = filterGalleryPhotos(GALLERY_PHOTOS, selectedCategory);
  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <div>
      <section className="nepali-hero-bg py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-[#B91C1C]">
                Campus Gallery · Showing {visiblePhotos.length} of {GALLERY_PHOTOS.length} plates
              </p>
              <h1 className="mt-3 max-w-[18ch] font-serif text-[clamp(2.15rem,3.9vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#17161F]">
                Campus halls, labs, and grounds.
              </h1>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="group"
              aria-label="Filter gallery by campus area"
              className="inline-flex shrink-0 flex-wrap items-center gap-1 rounded-[5px] border border-[#E5DDD0] bg-white p-1 sm:flex-nowrap"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`min-h-[38px] shrink-0 rounded-[4px] px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#B91C1C] text-white'
                        : 'text-[#524E59] hover:bg-[#FAF7F2] hover:text-[#17161F]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curated Architectural Grid */}
          <div
            data-testid="gallery-grid"
            className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            {visiblePhotos.map((photo, index) => {
              const isWide = selectedCategory === 'All' && photo.aspect === 'wide';
              return (
                <figure
                  key={photo.id}
                  className={`group rounded-[6px] border border-[#E5DDD0] bg-white p-3 shadow-[0_2px_10px_rgba(30,27,94,0.04)] transition-shadow hover:shadow-[0_8px_22px_rgba(30,27,94,0.08)] ${
                    isWide ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Inspect ${photo.title} in full view`}
                    className="relative block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B91C1C]"
                  >
                    <CampusImage
                      src={photo.src}
                      alt={photo.alt}
                      aspectClassName={isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                      priority={index < 2}
                      fallbackTitle={photo.title}
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-[4px] bg-[#1E1B5E]/90 px-2.5 py-1.5 text-[12px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <figcaption className="flex flex-col justify-between gap-2 pt-3.5 sm:flex-row sm:items-baseline">
                    <div>
                      <p className="font-serif text-[18px] text-[#17161F]">{photo.title}</p>
                      <p className="mt-0.5 text-[13px] text-[#524E59]">{photo.description}</p>
                    </div>
                    <span className="font-mono text-[12px] text-[#736D7A] whitespace-nowrap">
                      {photo.figureNumber} · {photo.wing}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accessible Full-Screen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17161F]/90 p-4 backdrop-blur-xs sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-[1040px] overflow-hidden rounded-[6px] border border-white/15 bg-[#17161F] p-4 sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <p className="font-mono text-[12px] text-[#F5D08A]">
                  {activePhoto.figureNumber} · {activePhoto.wing} · {lightboxIndex + 1} /{' '}
                  {visiblePhotos.length}
                </p>
                <h2 className="truncate font-serif text-[22px] font-medium text-white">
                  {activePhoto.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close photo viewer"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden bg-black">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-[14px] text-white/80">{activePhoto.description}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length,
                    )
                  }
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-[5px] border border-white/20 px-3.5 py-2 text-[13px] font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-[5px] border border-white/20 px-3.5 py-2 text-[13px] font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

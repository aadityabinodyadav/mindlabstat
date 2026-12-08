import { ArrowRight, MapPin } from 'lucide-react';
import {
  ACADEMIC_DIVISIONS,
  GALLERY_PHOTOS,
  IMAGES,
  SCHOOL_FACTS,
  TEACHERS,
  type PageId,
  type SchoolConfig,
} from '../data/schoolData';
import { CampusImage } from './CampusImage';
import { DhakaDivider, HimalayanSilhouette } from './NepaliMotif';

interface HomePageProps {
  config: SchoolConfig;
  onNavigate: (page: PageId) => void;
}

export function HomePage({ config, onNavigate }: HomePageProps) {
  const featuredSpaces = GALLERY_PHOTOS.slice(1, 3);
  const featuredTeachers = TEACHERS.filter((t) => t.photo !== null).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="nepali-hero-bg relative overflow-hidden border-b border-[#E5DDD0] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C58B2A]/40 bg-white/90 px-3.5 py-1.5 text-[12.5px] font-medium text-[#1E1B5E] shadow-[0_1px_4px_rgba(30,27,94,0.05)]">
                <span className="font-devanagari font-semibold text-[#B91C1C]">
                  {config.sanskritMotto}
                </span>
                <span className="text-[#C58B2A]" aria-hidden="true">
                  ❖
                </span>
                <span>{config.academicSessionBS}</span>
                <span className="text-[#C58B2A]" aria-hidden="true">
                  ·
                </span>
                <span>{config.gradesSpan}</span>
              </div>

              <h1 className="mt-5 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#17161F]">
                Rooted in Nepali values, built for{' '}
                <span className="text-[#B91C1C]">curious minds.</span>
              </h1>
              <p className="mt-3 font-devanagari text-[15px] font-medium text-[#1E1B5E]/85">
                {config.nepaliName} — {config.streetAddress}, {config.cityRegion}
              </p>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <div className="mb-5 flex items-center gap-4 rounded-[6px] border border-[#E5DDD0] bg-white/90 p-3.5 shadow-[0_2px_10px_rgba(30,27,94,0.04)]">
                <img
                  src={IMAGES.logo}
                  alt={`${config.name} Official Logo`}
                  className="h-14 w-14 shrink-0 object-contain"
                />
                <p className="text-[14.5px] leading-[1.6] text-[#524E59]">{config.motto}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('faculty')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[5px] bg-[#B91C1C] px-5 py-2.5 text-[14px] font-semibold text-white whitespace-nowrap shadow-[0_2px_8px_rgba(185,28,28,0.22)] transition-colors duration-150 hover:bg-[#991B1B] cursor-pointer"
                >
                  <span>Meet Our Faculty</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('academics')}
                  className="inline-flex min-h-[44px] items-center rounded-[5px] border border-[#1E1B5E]/25 bg-white px-5 py-2.5 text-[14px] font-medium text-[#1E1B5E] whitespace-nowrap transition-colors duration-150 hover:border-[#1E1B5E] hover:bg-[#EEF0FA]/40 cursor-pointer"
                >
                  Explore Academics
                </button>
              </div>
            </div>
          </div>

          {/* Primary Campus Photograph */}
          <figure className="mt-10 rounded-[6px] border border-[#E5DDD0] bg-white p-3 shadow-[0_6px_24px_rgba(30,27,94,0.06)]">
            <CampusImage
              src={IMAGES.campusHero}
              alt={`Main campus courtyard and assembly lawn of ${config.name}.`}
              aspectClassName="aspect-[16/9]"
              priority
              fallbackTitle={`${config.name} Main Campus`}
            />
            <figcaption className="flex flex-col justify-between gap-2 pt-3 text-[13px] text-[#524E59] sm:flex-row sm:items-center">
              <span className="font-medium text-[#17161F]">
                Fig. 01 — Main Academic Courtyard &amp; Morning Assembly Lawn
              </span>
              <span className="font-mono text-[12px] tabular-nums text-[#736D7A]">
                Classes {config.schoolDayHours} · Office {config.officeHours}
              </span>
            </figcaption>
          </figure>

          {/* 4-Column Institutional Facts Strip */}
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#E5DDD0] pt-8 lg:grid-cols-4">
            {SCHOOL_FACTS.slice(0, 4).map((fact) => (
              <div key={fact.label}>
                <p className="font-serif text-[28px] sm:text-[30px] font-medium leading-none tracking-[-0.02em] text-[#1E1B5E] tabular-nums">
                  {fact.value}
                </p>
                <p className="mt-2 text-[13px] font-semibold text-[#17161F]">{fact.label}</p>
                <p className="mt-0.5 text-[13px] text-[#524E59]">{fact.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Faculty Showcase (from Teachers.rar) */}
      <section className="border-b border-[#E5DDD0] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#B91C1C]">
                Our Educators · <span className="font-devanagari">शिक्षक परिवार</span>
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.02em] text-[#17161F]">
                Guided by {TEACHERS.length} dedicated local teachers.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('faculty')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#B91C1C] whitespace-nowrap hover:underline underline-offset-4 cursor-pointer"
            >
              <span>View all {TEACHERS.length} faculty members</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTeachers.map((teacher) => (
              <article
                key={teacher.id}
                onClick={() => onNavigate('faculty')}
                className="group cursor-pointer overflow-hidden rounded-[6px] border border-[#E5DDD0] bg-[#FAF7F2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C58B2A] hover:shadow-[0_8px_20px_rgba(30,27,94,0.08)]"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#F2ECE1]">
                  {teacher.photo && (
                    <img
                      src={teacher.photo}
                      alt={teacher.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="bg-white p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#B91C1C]">
                    {teacher.role}
                  </p>
                  <h3 className="mt-1 font-serif text-[18px] font-medium text-[#17161F]">
                    {teacher.name}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#524E59]">
                    <MapPin className="h-3.5 w-3.5 text-[#C58B2A]" aria-hidden="true" />
                    <span>{teacher.address}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Divisions Editorial Index */}
      <section className="border-b border-[#E5DDD0] bg-[#FAF7F2] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#B91C1C]">
                Academic Structure · <span className="font-devanagari">शैक्षिक तहहरू</span>
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.02em] text-[#17161F]">
                Three Nepali learning stages, Nursery to SEE.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1E1B5E] whitespace-nowrap hover:text-[#B91C1C] hover:underline underline-offset-4 cursor-pointer"
            >
              <span>Full curriculum &amp; Sun–Fri timetable</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 border-t border-[#E5DDD0]">
            {ACADEMIC_DIVISIONS.map((division) => (
              <div
                key={division.id}
                className="grid grid-cols-1 gap-4 border-b border-[#E5DDD0] py-7 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <span className="font-devanagari text-[16px] font-semibold text-[#B91C1C] lg:col-span-1">
                  {division.index}
                </span>
                <div className="lg:col-span-4">
                  <h3 className="font-serif text-[22px] font-medium text-[#17161F]">
                    {division.name}
                  </h3>
                  <p className="mt-0.5 font-devanagari text-[13px] font-medium text-[#1E1B5E]">
                    {division.nepaliLabel}
                  </p>
                  <p className="mt-1 text-[13px] text-[#524E59]">
                    {division.grades} · {division.ages} · {division.classSize}
                  </p>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#524E59] lg:col-span-7">
                  {division.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Spaces Rest Section */}
      <section className="border-b border-[#E5DDD0] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#B91C1C]">Campus &amp; Facilities</p>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.02em] text-[#17161F]">
                Bright spaces designed for focused study.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1E1B5E] whitespace-nowrap hover:text-[#B91C1C] hover:underline underline-offset-4 cursor-pointer"
            >
              <span>Explore photo gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredSpaces.map((photo) => (
              <figure
                key={photo.id}
                className="group rounded-[6px] border border-[#E5DDD0] bg-[#FAF7F2] p-3 transition-shadow hover:shadow-[0_8px_20px_rgba(30,27,94,0.06)]"
              >
                <CampusImage
                  src={photo.src}
                  alt={photo.alt}
                  aspectClassName="aspect-[4/3]"
                  fallbackTitle={photo.title}
                />
                <figcaption className="flex flex-col justify-between gap-1 pt-3 sm:flex-row sm:items-baseline">
                  <span className="font-serif text-[17px] text-[#17161F]">{photo.title}</span>
                  <span className="font-mono text-[12px] text-[#736D7A] whitespace-nowrap">
                    {photo.figureNumber} · {photo.wing}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <DhakaDivider className="mt-14" />
        </div>
      </section>

      {/* Location Strip with Himalayan Silhouette */}
      <section className="relative overflow-hidden bg-[#FAF7F2] pt-14 pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <div>
            <p className="text-[13px] font-medium text-[#B91C1C]">
              Visit Our Campus · <span className="font-devanagari">हाम्रो ठेगाना</span>
            </p>
            <h2 className="mt-1 font-serif text-[26px] font-medium text-[#17161F]">
              {config.streetAddress}, {config.cityRegion}
            </h2>
            <p className="mt-1 text-[14px] text-[#524E59]">
              Main Office open {config.officeHours} · Easily accessible from Kalyanpur Chowk &amp;
              Mirchaiya
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex min-h-[42px] items-center rounded-[5px] border border-[#E5DDD0] bg-white px-4 py-2 text-[14px] font-medium text-[#17161F] whitespace-nowrap hover:border-[#1E1B5E] transition-colors cursor-pointer"
            >
              About Our School
            </button>
            <button
              type="button"
              onClick={() => onNavigate('location')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[5px] bg-[#1E1B5E] px-5 py-2 text-[14px] font-semibold text-white whitespace-nowrap hover:bg-[#B91C1C] transition-colors cursor-pointer"
            >
              <span>Map &amp; Directions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <HimalayanSilhouette className="absolute inset-x-0 bottom-0 h-16 text-[#1E1B5E]" />
      </section>
    </div>
  );
}

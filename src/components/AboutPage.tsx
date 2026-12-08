import { ArrowRight } from 'lucide-react';
import {
  IMAGES,
  SCHOOL_FACTS,
  SCHOOL_PRINCIPLES,
  TEACHERS,
  type PageId,
  type SchoolConfig,
} from '../data/schoolData';
import { CampusImage } from './CampusImage';
import { DhakaDivider } from './NepaliMotif';

interface AboutPageProps {
  config: SchoolConfig;
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ config, onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Lead */}
      <section className="nepali-hero-bg border-b border-[#E5DDD0] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#B91C1C]">
                About {config.name} · <span className="font-devanagari">{config.nepaliName}</span>
              </p>
              <h1 className="mt-3 max-w-[20ch] font-serif text-[clamp(2.15rem,3.9vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#17161F]">
                Modern education grounded in Nepali sanskar.
              </h1>
              <p className="mt-5 max-w-[62ch] text-[16px] leading-[1.7] text-[#524E59]">
                Serving families across {config.streetAddress}, {config.cityRegion}, {config.name}{' '}
                provides structured English-medium schooling from {config.gradesSpan}. We pair
                strong CDC Nepal academics with personal teacher mentorship, cultural pride, and
                disciplined daily study habits.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-center rounded-[8px] border border-[#E5DDD0] bg-white px-7 py-6 text-center shadow-[0_4px_16px_rgba(30,27,94,0.06)]">
              <img
                src={IMAGES.logo}
                alt={`${config.name} Official Crest`}
                className="h-24 w-24 object-contain"
              />
              <p className="mt-3 font-devanagari text-[14px] font-semibold text-[#B91C1C]">
                {config.sanskritMotto}
              </p>
              <p className="mt-1 text-[12px] text-[#736D7A]">{config.academicSessionBS}</p>
            </div>
          </div>

          <figure className="mt-10 rounded-[6px] border border-[#E5DDD0] bg-white p-3 shadow-[0_4px_18px_rgba(30,27,94,0.05)]">
            <CampusImage
              src={IMAGES.libraryHall}
              alt="Saraswati Reading Hall and Resource Library."
              aspectClassName="aspect-[16/9]"
              priority
              fallbackTitle="Saraswati Reading Hall"
            />
            <figcaption className="flex flex-col justify-between gap-2 pt-3 text-[13px] text-[#524E59] sm:flex-row sm:items-center">
              <span>Saraswati Reading Hall &amp; Resource Library — Academic Block, Level 2</span>
              <span className="font-mono text-[12px] text-[#736D7A]">
                Nepali, English &amp; SEE Reference Collection
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="border-b border-[#E5DDD0] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-[13px] font-medium text-[#B91C1C]">
            Educational Philosophy · <span className="font-devanagari">हाम्रो दृष्टिकोण</span>
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-medium tracking-[-0.02em] text-[#17161F]">
            Three principles that guide every school day.
          </h2>

          <div className="mt-10 border-t border-[#E5DDD0]">
            {SCHOOL_PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="grid grid-cols-1 gap-4 border-b border-[#E5DDD0] py-7 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <span className="font-devanagari text-[16px] font-semibold text-[#B91C1C] lg:col-span-1">
                  {principle.index}
                </span>
                <h3 className="font-serif text-[22px] font-medium text-[#17161F] lg:col-span-4">
                  {principle.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-[#524E59] lg:col-span-7">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Facts & Faculty Directory Preview */}
      <section className="border-b border-[#E5DDD0] bg-[#FAF7F2] py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-[13px] font-medium text-[#B91C1C]">School Profile</p>
            <h2 className="mt-2 font-serif text-[28px] font-medium text-[#17161F]">
              Institutional facts.
            </h2>
            <dl className="mt-6 border-t border-[#E5DDD0]">
              {SCHOOL_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-1 border-b border-[#E5DDD0] py-4 sm:grid-cols-12 sm:items-baseline"
                >
                  <dt className="text-[13px] text-[#524E59] sm:col-span-5">{fact.label}</dt>
                  <dd className="sm:col-span-7">
                    <span className="font-semibold text-[#1E1B5E] tabular-nums">{fact.value}</span>
                    <span className="ml-2 text-[13px] text-[#736D7A]">{fact.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[13px] font-medium text-[#B91C1C]">Teaching Faculty</p>
                <h2 className="mt-2 font-serif text-[28px] font-medium text-[#17161F]">
                  Faculty roster ({TEACHERS.length}).
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('faculty')}
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#1E1B5E] hover:text-[#B91C1C] cursor-pointer"
              >
                <span>Full portraits</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-6 border-t border-[#E5DDD0]">
              {TEACHERS.slice(0, 6).map((teacher) => (
                <div
                  key={teacher.id}
                  className="grid grid-cols-1 gap-1 border-b border-[#E5DDD0] py-3.5 sm:grid-cols-12 sm:items-baseline"
                >
                  <dt className="text-[13px] text-[#524E59] sm:col-span-5">{teacher.role}</dt>
                  <dd className="sm:col-span-7">
                    <span className="font-medium text-[#17161F]">{teacher.name}</span>
                    <span className="ml-2 text-[12.5px] text-[#736D7A]">{teacher.address}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              onClick={() => onNavigate('faculty')}
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-[5px] bg-[#1E1B5E] px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
            >
              <span>Browse All {TEACHERS.length} Teachers</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Cultural Traditions & Community Gatherings */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-[13px] font-medium text-[#B91C1C]">
                  Campus Culture · <span className="font-devanagari">सांस्कृतिक जीवन</span>
                </p>
                <h2 className="mt-2 font-serif text-[28px] font-medium leading-[1.2] text-[#17161F]">
                  Celebrating Saraswati Puja, Mithila heritage, and student voices.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#524E59]">
                  Throughout the Bikram Sambat calendar, students take part in Saraswati Puja
                  (Basanta Panchami), Friday inter-house quiz and elocution contests, Mithila art
                  exhibitions, Annual Sports Meet, and Parents Day gatherings in our Assembly Hall.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('academics')}
                  className="inline-flex min-h-[42px] items-center rounded-[5px] bg-[#B91C1C] px-5 py-2 text-[14px] font-semibold text-white whitespace-nowrap hover:bg-[#991B1B] transition-colors cursor-pointer"
                >
                  View Academics
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex min-h-[42px] items-center rounded-[5px] border border-[#E5DDD0] bg-[#FAF7F2] px-4 py-2 text-[14px] font-medium text-[#17161F] whitespace-nowrap hover:border-[#1E1B5E] transition-colors cursor-pointer"
                >
                  Open Campus Gallery
                </button>
              </div>
            </div>

            <figure className="rounded-[6px] border border-[#E5DDD0] bg-[#FAF7F2] p-3 lg:col-span-7">
              <CampusImage
                src={IMAGES.auditorium}
                alt="Cultural and Academic Assembly Hall."
                aspectClassName="aspect-[4/3] lg:h-full"
                fallbackTitle="Cultural & Academic Assembly Hall"
              />
            </figure>
          </div>

          <DhakaDivider className="mt-14" />
        </div>
      </section>
    </div>
  );
}

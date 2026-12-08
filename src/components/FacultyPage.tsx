import { useEffect, useState } from 'react';
import { MapPin, Phone, Search, Users, X } from 'lucide-react';
import {
  FACULTY_AREA_FILTERS,
  IMAGES,
  TEACHERS,
  filterTeachers,
  getInitials,
  type FacultyAreaFilter,
  type SchoolConfig,
  type TeacherProfile,
} from '../data/schoolData';
import { DhakaDivider } from './NepaliMotif';

interface FacultyPageProps {
  config: SchoolConfig;
}

export function FacultyPage({ config }: FacultyPageProps) {
  const [selectedArea, setSelectedArea] = useState<FacultyAreaFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherProfile | null>(null);

  const visibleTeachers = filterTeachers(TEACHERS, selectedArea, searchQuery);

  useEffect(() => {
    if (!selectedTeacher) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedTeacher(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTeacher]);

  const kalyanpurCount = TEACHERS.filter((t) => t.areaGroup === 'Kalyanpur').length;
  const regionalCount = TEACHERS.filter((t) => t.areaGroup === 'Mirchaiya & Nagrain').length;

  return (
    <div>
      {/* Header Band */}
      <section className="nepali-hero-bg border-b border-[#E5DDD0] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-[13px] font-medium text-[#B91C1C]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Our Educators</span>
                <span aria-hidden="true">·</span>
                <span className="font-devanagari">हाम्रा समर्पित शिक्षकहरू</span>
              </p>
              <h1 className="mt-3 max-w-[20ch] font-serif text-[clamp(2.15rem,3.9vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#17161F]">
                The teachers guiding {config.name}.
              </h1>
              <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.7] text-[#524E59]">
                Meet our {TEACHERS.length} dedicated faculty members from Kalyanpur, Mirchaiya, and
                Nagrain who mentor students every day with care, discipline, and academic clarity.
              </p>
            </div>

            {/* Quick Faculty Summary Badge */}
            <div className="flex shrink-0 items-center gap-5 rounded-[6px] border border-[#E5DDD0] bg-white px-5 py-4 shadow-[0_2px_10px_rgba(30,27,94,0.04)]">
              <div>
                <p className="font-serif text-[28px] font-semibold leading-none text-[#1E1B5E] tabular-nums">
                  {TEACHERS.length}
                </p>
                <p className="mt-1 text-[12px] text-[#736D7A]">Active Teachers</p>
              </div>
              <div className="h-9 w-[1px] bg-[#E5DDD0]" aria-hidden="true" />
              <div>
                <p className="font-serif text-[28px] font-semibold leading-none text-[#B91C1C] tabular-nums">
                  {kalyanpurCount}
                </p>
                <p className="mt-1 text-[12px] text-[#736D7A]">Kalyanpur Wards</p>
              </div>
              <div className="h-9 w-[1px] bg-[#E5DDD0]" aria-hidden="true" />
              <div>
                <p className="font-serif text-[28px] font-semibold leading-none text-[#C58B2A] tabular-nums">
                  {regionalCount}
                </p>
                <p className="mt-1 text-[12px] text-[#736D7A]">Mirchaiya / Nagrain</p>
              </div>
            </div>
          </div>

          {/* Search & Area Filter Bar */}
          <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="relative w-full sm:max-w-[340px]">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#736D7A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search teacher name or ward..."
                aria-label="Search teachers by name or ward"
                className="min-h-[42px] w-full rounded-[5px] border border-[#E5DDD0] bg-white py-2 pl-10 pr-4 text-[14px] text-[#17161F] placeholder:text-[#736D7A] focus:border-[#B91C1C] focus:outline-none"
              />
            </div>

            <div
              role="group"
              aria-label="Filter faculty by locality"
              className="inline-flex flex-wrap items-center gap-1 rounded-[5px] border border-[#E5DDD0] bg-white p-1"
            >
              {FACULTY_AREA_FILTERS.map((area) => {
                const isActive = selectedArea === area;
                return (
                  <button
                    key={area}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedArea(area)}
                    className={`min-h-[36px] rounded-[4px] px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#B91C1C] text-white'
                        : 'text-[#524E59] hover:bg-[#FAF7F2] hover:text-[#17161F]'
                    }`}
                  >
                    {area}
                  </button>
                );
              })}
            </div>
          </div>

          <DhakaDivider className="mt-10" />

          {/* Faculty Portrait Grid */}
          {visibleTeachers.length === 0 ? (
            <div className="mt-10 rounded-[6px] border border-[#E5DDD0] bg-white p-10 text-center">
              <p className="font-serif text-[20px] text-[#17161F]">No matching teachers found.</p>
              <p className="mt-2 text-[14px] text-[#524E59]">
                Try clearing the search filter to browse all {TEACHERS.length} educators.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedArea('All');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex min-h-[38px] items-center rounded-[5px] bg-[#1E1B5E] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
              >
                Show All Faculty
              </button>
            </div>
          ) : (
            <div
              data-testid="faculty-grid"
              className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {visibleTeachers.map((teacher) => (
                <article
                  key={teacher.id}
                  className="group flex flex-col overflow-hidden rounded-[6px] border border-[#E5DDD0] bg-white shadow-[0_2px_10px_rgba(30,27,94,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C58B2A]/80 hover:shadow-[0_10px_24px_rgba(30,27,94,0.09)]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedTeacher(teacher)}
                    aria-label={`View profile of ${teacher.name}`}
                    className="relative block w-full overflow-hidden bg-[#F2ECE1] text-left cursor-pointer"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden">
                      {teacher.photo ? (
                        <img
                          src={teacher.photo}
                          alt={`Portrait of ${teacher.name}, ${teacher.role} at ${config.name}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1E1B5E] via-[#282375] to-[#17144A] p-6 text-center">
                          <img
                            src={IMAGES.emblem}
                            alt=""
                            aria-hidden="true"
                            className="absolute right-3 top-3 h-8 w-8 rounded-full bg-white/95 p-1 opacity-90"
                          />
                          <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#F5D08A]/70 bg-white/10 font-serif text-[32px] font-medium tracking-wide text-[#FAF7F2]">
                            {getInitials(teacher.name)}
                          </div>
                          <p className="mt-4 font-devanagari text-[12px] text-[#F5D08A]/90">
                            माइन्ड ल्याब शिक्षक परिवार
                          </p>
                        </div>
                      )}
                    </div>
                    <span className="absolute bottom-2.5 left-2.5 rounded-[4px] bg-[#1E1B5E]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#FAF7F2] backdrop-blur-xs">
                      ID #{String(teacher.serialNo).padStart(2, '0')}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#B91C1C]">
                        {teacher.role}
                      </p>
                      <h2 className="mt-1 font-serif text-[19px] font-medium leading-snug text-[#17161F]">
                        {teacher.name}
                      </h2>
                    </div>

                    <div className="mt-4 space-y-1.5 border-t border-[#F2ECE1] pt-3 text-[13px] text-[#524E59]">
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C58B2A]" aria-hidden="true" />
                        <span>{teacher.address}</span>
                      </p>
                      <p className="flex items-center gap-2 text-[12.5px] text-[#736D7A]">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#E5DDD0]" aria-hidden="true" />
                        <span>Contact via School Office</span>
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Guru Vandana / Values Band */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <div>
            <p className="font-devanagari text-[14px] font-medium text-[#B91C1C]">
              गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः
            </p>
            <h2 className="mt-1 font-serif text-[26px] font-medium text-[#17161F]">
              Dedicated mentors rooted in our community.
            </h2>
            <p className="mt-1.5 max-w-[60ch] text-[14.5px] text-[#524E59]">
              Guardians are welcome to meet faculty members during office hours ({config.officeHours})
              for academic guidance and terminal progress consultations.
            </p>
          </div>
          <a
            href={`tel:${config.phone.split('/')[0].trim()}`}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-[5px] bg-[#1E1B5E] px-5 py-2.5 text-[14px] font-semibold text-white whitespace-nowrap hover:bg-[#B91C1C] transition-colors"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call School Office</span>
          </a>
        </div>
      </section>

      {/* Teacher Detail Modal */}
      {selectedTeacher && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedTeacher.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17161F]/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedTeacher(null)}
        >
          <div
            className="relative w-full max-w-[540px] overflow-hidden rounded-[8px] border border-[#E5DDD0] bg-[#FAF7F2] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dhaka-ribbon" aria-hidden="true" />
            <button
              type="button"
              aria-label="Close teacher profile"
              onClick={() => setSelectedTeacher(null)}
              className="absolute right-4 top-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DDD0] bg-white/95 text-[#17161F] hover:border-[#B91C1C] hover:text-[#B91C1C] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="bg-[#F2ECE1] sm:col-span-5">
                <div className="aspect-[3/4] w-full sm:h-full">
                  {selectedTeacher.photo ? (
                    <img
                      src={selectedTeacher.photo}
                      alt={selectedTeacher.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#1E1B5E] to-[#141145] p-6 text-white">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F5D08A] bg-white/10 font-serif text-[28px]">
                        {getInitials(selectedTeacher.name)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#B91C1C]">
                    {selectedTeacher.role}
                  </p>
                  <h2 className="mt-1 font-serif text-[24px] font-medium leading-tight text-[#17161F]">
                    {selectedTeacher.name}
                  </h2>
                  <p className="mt-1 text-[13px] text-[#736D7A]">{config.name}</p>

                  <dl className="mt-5 space-y-3 border-t border-[#E5DDD0] pt-4 text-[14px]">
                    <div>
                      <dt className="text-[12px] text-[#736D7A]">Faculty ID</dt>
                      <dd className="font-mono font-medium text-[#1E1B5E]">
                        ML-{String(selectedTeacher.serialNo).padStart(2, '0')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#736D7A]">Residence / Locality</dt>
                      <dd className="font-medium text-[#17161F]">{selectedTeacher.address}</dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#736D7A]">Direct Contact</dt>
                      <dd className="font-medium text-[#17161F]">Available via Main Office</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import {
  ACADEMIC_DEPARTMENTS,
  ACADEMIC_DIVISIONS,
  DAILY_SCHEDULE,
  IMAGES,
  type AcademicDivision,
  type SchoolConfig,
} from '../data/schoolData';
import { CampusImage } from './CampusImage';

interface AcademicsPageProps {
  config: SchoolConfig;
}

export function AcademicsPage({ config }: AcademicsPageProps) {
  const [selectedDivisionId, setSelectedDivisionId] =
    useState<AcademicDivision['id']>('preprimary');
  const activeDivision =
    ACADEMIC_DIVISIONS.find((division) => division.id === selectedDivisionId) ??
    ACADEMIC_DIVISIONS[0];

  return (
    <div>
      {/* Header */}
      <section className="nepali-hero-bg border-b border-[#E5DDD0] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-[13px] font-medium text-[#B91C1C]">
            Academics · {config.gradesSpan} · CDC Nepal Curriculum
          </p>
          <h1 className="mt-3 max-w-[22ch] font-serif text-[clamp(2.15rem,3.9vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#17161F]">
            Structured Nepali curriculum from early childhood to SEE.
          </h1>
          <p className="mt-5 max-w-[62ch] text-[16px] leading-[1.7] text-[#524E59]">
            Following the Curriculum Development Centre (CDC) Nepal framework, every stage builds
            fluency in English and Nepali alongside strong mathematics, practical science, computer
            literacy, and moral education.
          </p>

          {/* Interactive Division Selector */}
          <div className="mt-10 overflow-hidden rounded-[6px] border border-[#E5DDD0] bg-white shadow-[0_4px_16px_rgba(30,27,94,0.05)]">
            <div
              role="tablist"
              aria-label="Academic divisions"
              className="flex flex-wrap border-b border-[#E5DDD0] bg-[#FAF7F2]"
            >
              {ACADEMIC_DIVISIONS.map((division) => {
                const isSelected = division.id === activeDivision.id;
                return (
                  <button
                    key={division.id}
                    type="button"
                    role="tab"
                    id={`tab-${division.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${division.id}`}
                    onClick={() => setSelectedDivisionId(division.id)}
                    className={`min-h-[54px] flex-1 border-r border-[#E5DDD0] px-6 py-3.5 text-left transition-colors duration-150 last:border-r-0 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#17161F] shadow-[inset_0_-2.5px_0_0_#B91C1C]'
                        : 'text-[#524E59] hover:bg-white/70 hover:text-[#17161F]'
                    }`}
                  >
                    <span className="font-devanagari text-[13px] font-semibold text-[#B91C1C]">
                      {division.index}
                    </span>
                    <span className="ml-2.5 font-serif text-[18px] font-medium whitespace-nowrap">
                      {division.name}
                    </span>
                    <span className="ml-2 text-[13px] text-[#736D7A] whitespace-nowrap">
                      {division.grades}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${activeDivision.id}`}
              aria-labelledby={`tab-${activeDivision.id}`}
              className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:p-10"
            >
              <div className="lg:col-span-5">
                <p className="font-devanagari text-[13.5px] font-semibold text-[#B91C1C]">
                  {activeDivision.nepaliLabel}
                </p>
                <p className="mt-1 text-[13px] text-[#524E59]">
                  {activeDivision.grades} · {activeDivision.ages} · {activeDivision.classSize}
                </p>
                <h2 className="mt-2 font-serif text-[28px] font-medium text-[#17161F]">
                  {activeDivision.name}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#524E59]">
                  {activeDivision.summary}
                </p>
              </div>

              <div className="border-t border-[#F2ECE1] pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#1E1B5E]">
                  Core Study Focus
                </p>
                <ul className="mt-4 divide-y divide-[#F2ECE1]">
                  {activeDivision.focusAreas.map((focus, idx) => (
                    <li
                      key={focus}
                      className="flex items-baseline gap-4 py-3 text-[15px] text-[#524E59] first:pt-0 last:pb-0"
                    >
                      <span className="font-mono text-[12px] font-medium text-[#B91C1C] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Environments Pair */}
      <section className="border-b border-[#E5DDD0] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <figure className="rounded-[6px] border border-[#E5DDD0] bg-[#FAF7F2] p-3">
              <CampusImage
                src={IMAGES.scienceLab}
                alt="Integrated Science and Practical Laboratory."
                aspectClassName="aspect-[4/3]"
                fallbackTitle="Integrated Science Laboratory"
              />
              <figcaption className="flex items-baseline justify-between gap-2 pt-3 text-[13px]">
                <span className="font-serif text-[16px] text-[#17161F]">
                  Science Wing — Physics, Chemistry &amp; Biology Lab
                </span>
                <span className="font-mono text-[12px] text-[#736D7A] whitespace-nowrap">
                  Room 204
                </span>
              </figcaption>
            </figure>

            <figure className="rounded-[6px] border border-[#E5DDD0] bg-[#FAF7F2] p-3">
              <CampusImage
                src={IMAGES.artStudio}
                alt="Fine Arts and Mithila Craft Studio."
                aspectClassName="aspect-[4/3]"
                fallbackTitle="Mithila Art & Creative Studio"
              />
              <figcaption className="flex items-baseline justify-between gap-2 pt-3 text-[13px]">
                <span className="font-serif text-[16px] text-[#17161F]">
                  Creative Wing — Mithila Art &amp; Craft Studio
                </span>
                <span className="font-mono text-[12px] text-[#736D7A] whitespace-nowrap">
                  Studio A
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Core Departments Index */}
      <section className="border-b border-[#E5DDD0] bg-[#FAF7F2] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-[13px] font-medium text-[#B91C1C]">Academic Departments</p>
          <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-medium tracking-[-0.02em] text-[#17161F]">
            Six core areas of study &amp; co-curriculars.
          </h2>

          <div className="mt-10 border-t border-[#E5DDD0]">
            {ACADEMIC_DEPARTMENTS.map((dept) => (
              <div
                key={dept.name}
                className="grid grid-cols-1 gap-3 border-b border-[#E5DDD0] py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <span className="font-devanagari text-[15px] font-semibold text-[#B91C1C] lg:col-span-1">
                  {dept.index}
                </span>
                <div className="lg:col-span-4">
                  <h3 className="font-serif text-[21px] font-medium text-[#17161F]">{dept.name}</h3>
                  <p className="mt-0.5 text-[13px] text-[#736D7A]">{dept.wing}</p>
                </div>
                <p className="text-[14px] leading-relaxed text-[#524E59] lg:col-span-7">
                  {dept.courses.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standard Nepali School Day Timetable */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-[13px] font-medium text-[#B91C1C]">
            Daily Timetable · <span className="font-devanagari">दैनिक समय-तालिका (आइतबार–शुक्रबार)</span>
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-medium tracking-[-0.02em] text-[#17161F]">
            Standard school day ({config.schoolDayHours}).
          </h2>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left tabular-nums">
              <thead>
                <tr className="border-b-2 border-[#1E1B5E]/20 text-[12px] font-semibold uppercase tracking-[0.05em] text-[#1E1B5E]">
                  <th scope="col" className="py-3 pr-6">
                    Time (NPT)
                  </th>
                  <th scope="col" className="py-3 pr-6">
                    Period / Session
                  </th>
                  <th scope="col" className="py-3">
                    Overview
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DDD0] text-[15px]">
                {DAILY_SCHEDULE.map((row) => (
                  <tr key={row.time} className="hover:bg-[#FAF7F2]/70 transition-colors">
                    <td className="py-4 pr-6 font-mono text-[13px] font-medium text-[#B91C1C] whitespace-nowrap">
                      {row.time}
                    </td>
                    <td className="py-4 pr-6 font-medium text-[#17161F] whitespace-nowrap">
                      {row.period}
                    </td>
                    <td className="py-4 text-[#524E59]">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { TRANSIT_ROUTES, type SchoolConfig } from '../data/schoolData';
import { buildOsmDirectUrl, buildOsmEmbedUrl } from '../utils/codeGenerator';

interface LocationPageProps {
  config: SchoolConfig;
}

const ZOOM_STEPS = [
  { label: 'Campus', delta: 0.005 },
  { label: 'Municipality', delta: 0.018 },
  { label: 'District', delta: 0.06 },
] as const;

export function LocationPage({ config }: LocationPageProps) {
  const [zoomIndex, setZoomIndex] = useState(1);
  const currentZoom = ZOOM_STEPS[zoomIndex];
  const embedUrl = buildOsmEmbedUrl(config.latitude, config.longitude, currentZoom.delta);
  const directUrl = buildOsmDirectUrl(config.latitude, config.longitude);

  const formattedCoords = `${Math.abs(config.latitude).toFixed(4)}° ${
    config.latitude >= 0 ? 'N' : 'S'
  }, ${Math.abs(config.longitude).toFixed(4)}° ${config.longitude >= 0 ? 'E' : 'W'}`;

  return (
    <div>
      {/* Location Lead & Embedded Map */}
      <section className="nepali-hero-bg border-b border-[#E5DDD0] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-[#B91C1C]">
                Where We Are Located · {config.cityRegion}
              </p>
              <h1 className="mt-3 max-w-[18ch] font-serif text-[clamp(2.15rem,3.9vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#17161F]">
                Campus map and directions.
              </h1>
              <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.7] text-[#524E59]">
                {config.streetAddress}, {config.cityRegion}. Parents and visitors are welcome at
                the Main Office Sunday through Friday during school hours.
              </p>
            </div>

            {/* Map View Preset Control */}
            <div
              role="group"
              aria-label="Map scale view"
              className="inline-flex shrink-0 items-center gap-1 rounded-[5px] border border-[#E5DDD0] bg-white p-1"
            >
              {ZOOM_STEPS.map((step, idx) => {
                const isActive = idx === zoomIndex;
                return (
                  <button
                    key={step.label}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setZoomIndex(idx)}
                    className={`min-h-[38px] rounded-[4px] px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#B91C1C] text-white'
                        : 'text-[#524E59] hover:bg-[#FAF7F2] hover:text-[#17161F]'
                    }`}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Embedded OpenStreetMap Frame (100% Static Compatible, Zero API Keys) */}
          <div className="mt-8 rounded-[6px] border border-[#E5DDD0] bg-white p-3 shadow-[0_6px_22px_rgba(30,27,94,0.06)]">
            <div className="relative h-[420px] w-full overflow-hidden bg-[#F2ECE1] sm:h-[480px]">
              <iframe
                title={`Interactive campus map for ${config.name}`}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-col justify-between gap-2 pt-3 text-[13px] text-[#524E59] sm:flex-row sm:items-center">
              <span>
                {config.mapLabel} ·{' '}
                <span className="font-mono text-[12px] tabular-nums text-[#736D7A]">
                  {formattedCoords}
                </span>
              </span>
              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1E1B5E] hover:text-[#B91C1C] hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Open in OpenStreetMap</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Address, Hours & Transit Directory */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-[13px] font-medium text-[#B91C1C]">Campus Directory</p>
            <h2 className="mt-2 font-serif text-[28px] font-medium text-[#17161F]">
              Address &amp; hours.
            </h2>

            <dl className="mt-6 border-t border-[#E5DDD0]">
              <div className="grid grid-cols-1 gap-1 border-b border-[#E5DDD0] py-4 sm:grid-cols-12 sm:items-baseline">
                <dt className="text-[13px] text-[#524E59] sm:col-span-4">Campus Address</dt>
                <dd className="font-medium text-[#17161F] sm:col-span-8">
                  {config.streetAddress}, {config.cityRegion}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-[#E5DDD0] py-4 sm:grid-cols-12 sm:items-baseline">
                <dt className="text-[13px] text-[#524E59] sm:col-span-4">Main Office</dt>
                <dd className="font-medium text-[#17161F] tabular-nums sm:col-span-8">
                  {config.officeHours}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-[#E5DDD0] py-4 sm:grid-cols-12 sm:items-baseline">
                <dt className="text-[13px] text-[#524E59] sm:col-span-4">School Hours</dt>
                <dd className="font-medium text-[#17161F] tabular-nums sm:col-span-8">
                  {config.schoolDayHours}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-[#E5DDD0] py-4 sm:grid-cols-12 sm:items-baseline">
                <dt className="text-[13px] text-[#524E59] sm:col-span-4">Telephone</dt>
                <dd className="font-mono text-[14px] text-[#1E1B5E] tabular-nums sm:col-span-8">
                  {config.phone}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 border-b border-[#E5DDD0] py-4 sm:grid-cols-12 sm:items-baseline">
                <dt className="text-[13px] text-[#524E59] sm:col-span-4">Email</dt>
                <dd className="font-medium text-[#17161F] sm:col-span-8">{config.email}</dd>
              </div>
            </dl>
          </div>

          <div>
            <p className="text-[13px] font-medium text-[#B91C1C]">Arrival &amp; Routes</p>
            <h2 className="mt-2 font-serif text-[28px] font-medium text-[#17161F]">
              Getting to campus.
            </h2>

            <dl className="mt-6 border-t border-[#E5DDD0]">
              {TRANSIT_ROUTES.map((item) => (
                <div
                  key={item.mode}
                  className="grid grid-cols-1 gap-1 border-b border-[#E5DDD0] py-4 sm:grid-cols-12 sm:items-baseline"
                >
                  <dt className="text-[13px] text-[#524E59] sm:col-span-4">{item.mode}</dt>
                  <dd className="sm:col-span-8">
                    <span className="font-medium text-[#17161F]">{item.route}</span>
                    <span className="ml-2 text-[13px] text-[#736D7A]">{item.walkTime}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}

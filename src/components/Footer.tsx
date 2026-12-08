import { IMAGES, type PageId, type SchoolConfig } from '../data/schoolData';

interface FooterProps {
  config: SchoolConfig;
  onNavigate: (page: PageId) => void;
  onOpenCodeDrawer: () => void;
}

export function Footer({ config, onNavigate, onOpenCodeDrawer }: FooterProps) {
  return (
    <footer className="relative bg-[#1E1B5E] text-[#FAF7F2]">
      <div className="dhaka-ribbon" aria-hidden="true" />

      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-10 border-b border-white/15 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm">
                <img
                  src={IMAGES.logo}
                  alt={`${config.name} Logo`}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-[18px] font-medium leading-tight text-white">
                  {config.name}
                </p>
                <p className="mt-0.5 font-devanagari text-[12px] text-[#F5D08A]">
                  {config.nepaliName}
                </p>
              </div>
            </div>

            <p className="mt-4 font-devanagari text-[13px] text-white/80">
              “{config.sanskritMotto}”
            </p>
            <p className="mt-1.5 text-[13px] text-white/70">
              {config.gradesSpan} · {config.academicSessionBS}
            </p>


          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F5D08A]">
              Campus Address
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-white/80">
              {config.streetAddress}
              <br />
              {config.cityRegion}
            </p>
            <p className="mt-2 font-devanagari text-[13px] text-white/60">
              कल्याणपुर नगरपालिका, सिरहा, मधेश प्रदेश
            </p>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F5D08A]">
              Office Hours &amp; Contact
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-white/80">
              {config.officeHours}
              <br />
              <span className="font-mono text-[13px] tabular-nums text-white/90">
                {config.phone}
              </span>
            </p>
            <p className="mt-2 text-[12.5px] text-white/60">Closed on Saturdays &amp; Public Holidays</p>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F5D08A]">
              Site Directory
            </p>
            <ul className="mt-3 space-y-2 text-[14px] text-white/80">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Us' },
                  { id: 'academics', label: 'Academics' },
                  { id: 'faculty', label: 'Faculty & Teachers' },
                  { id: 'gallery', label: 'Gallery' },
                  { id: 'location', label: 'Location & Map' },
                ] as const
              ).map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-[#F5D08A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-[13px] text-white/65 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {config.name}. All rights reserved.
          </span>
          <span className="font-mono text-[12.5px]">{config.email}</span>
        </div>
      </div>
    </footer>
  );
}

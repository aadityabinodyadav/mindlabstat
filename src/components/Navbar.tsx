import { useState } from 'react';
import { Code2, Menu, X } from 'lucide-react';
import { IMAGES, type PageId } from '../data/schoolData';

interface NavbarProps {
  schoolName: string;
  nepaliName: string;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenCodeDrawer: () => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'academics', label: 'Academics' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
];

export function Navbar({
  schoolName,
  nepaliName,
  activePage,
  onNavigate,
  onOpenCodeDrawer,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DDD0] bg-[#FAF7F2]/95 backdrop-blur-md">
      {/* Subtle Nepali Dhaka-weave geometric top trim */}
      <div className="dhaka-ribbon" aria-hidden="true" />

      <div className="mx-auto flex h-[74px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Mind Lab Official Emblem + Bilingual Wordmark */}
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleSelect('home');
          }}
          className="group flex min-w-0 items-center gap-3 transition-opacity duration-150"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5DDD0] bg-white p-1 shadow-[0_1px_4px_rgba(30,27,94,0.08)] transition-transform duration-200 group-hover:scale-[1.03]">
            <img
              src={IMAGES.emblem}
              alt={`${schoolName} Emblem`}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-[16px] sm:text-[18px] font-semibold leading-tight tracking-[-0.02em] text-[#1E1B5E] group-hover:text-[#B91C1C] transition-colors">
              {schoolName}
            </span>
            <span className="hidden sm:block truncate font-devanagari text-[11.5px] font-medium text-[#736D7A]">
              {nepaliName}
            </span>
          </span>
        </a>

        {/* Zone 2: 6 Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  handleSelect(item.id);
                }}
                className={`relative py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${isActive
                    ? 'text-[#B91C1C] after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[2px] after:rounded-full after:bg-[#B91C1C]'
                    : 'text-[#524E59] hover:text-[#1E1B5E]'
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">


          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[5px] border border-[#E5DDD0] bg-white text-[#17161F] lg:hidden cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E5DDD0] bg-white px-6 py-4 lg:hidden shadow-lg"
        >
          <div className="flex flex-col divide-y divide-[#F2ECE1]">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    handleSelect(item.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between text-[15px] font-medium ${isActive ? 'text-[#B91C1C]' : 'text-[#17161F]'
                    }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="rounded-full bg-[#FEF2F2] px-2.5 py-0.5 text-[11.5px] font-medium text-[#B91C1C]">
                      Current
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

import { useEffect, useState } from 'react';
import {
  DEFAULT_SCHOOL_CONFIG,
  type PageId,
  type SchoolConfig,
} from './data/schoolData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { AcademicsPage } from './components/AcademicsPage';
import { FacultyPage } from './components/FacultyPage';
import { GalleryPage } from './components/GalleryPage';
import { LocationPage } from './components/LocationPage';
import { CodeExportDrawer } from './components/CodeExportDrawer';

const VALID_PAGES: PageId[] = ['home', 'about', 'academics', 'faculty', 'gallery', 'location'];

function readPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (VALID_PAGES.includes(hash as PageId)) {
    return hash as PageId;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => readPageFromHash());
  const [schoolConfig, setSchoolConfig] = useState<SchoolConfig>(DEFAULT_SCHOOL_CONFIG);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(readPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    const nextHash = `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#17161F]">
      <Navbar
        schoolName={schoolConfig.name}
        nepaliName={schoolConfig.nepaliName}
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenCodeDrawer={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage config={schoolConfig} onNavigate={handleNavigate} />
        )}
        {activePage === 'about' && (
          <AboutPage config={schoolConfig} onNavigate={handleNavigate} />
        )}
        {activePage === 'academics' && <AcademicsPage config={schoolConfig} />}
        {activePage === 'faculty' && <FacultyPage config={schoolConfig} />}
        {activePage === 'gallery' && <GalleryPage />}
        {activePage === 'location' && <LocationPage config={schoolConfig} />}
      </main>

      <Footer
        config={schoolConfig}
        onNavigate={handleNavigate}
        onOpenCodeDrawer={() => setDrawerOpen(true)}
      />

      <CodeExportDrawer
        open={drawerOpen}
        config={schoolConfig}
        onUpdateConfig={setSchoolConfig}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

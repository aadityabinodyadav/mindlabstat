import {
  ACADEMIC_DEPARTMENTS,
  ACADEMIC_DIVISIONS,
  DAILY_SCHEDULE,
  GALLERY_PHOTOS,
  SCHOOL_FACTS,
  SCHOOL_PRINCIPLES,
  TEACHERS,
  TRANSIT_ROUTES,
  getInitials,
  type SchoolConfig,
} from '../data/schoolData';

export type ExportFileName =
  | 'index.html'
  | 'about.html'
  | 'academics.html'
  | 'faculty.html'
  | 'gallery.html'
  | 'location.html'
  | 'styles.css';

export interface GeneratedStaticFile {
  filename: ExportFileName;
  language: 'html' | 'css';
  description: string;
  content: string;
}

const DEFAULT_LAT = 26.7635;
const DEFAULT_LNG = 86.2035;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function clampCoordinate(
  value: number,
  min: number,
  max: number,
  fallback: number,
): number {
  if (!Number.isFinite(value)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, value));
}

export function buildOsmEmbedUrl(latitude: number, longitude: number, delta = 0.018): string {
  const lat = clampCoordinate(latitude, -85, 85, DEFAULT_LAT);
  const lng = clampCoordinate(longitude, -180, 180, DEFAULT_LNG);
  const left = (lng - delta).toFixed(5);
  const bottom = (lat - delta * 0.65).toFixed(5);
  const right = (lng + delta).toFixed(5);
  const top = (lat + delta * 0.65).toFixed(5);
  const markerLat = lat.toFixed(5);
  const markerLng = lng.toFixed(5);
  return `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${markerLat}%2C${markerLng}`;
}

export function buildOsmDirectUrl(latitude: number, longitude: number): string {
  const lat = clampCoordinate(latitude, -85, 85, DEFAULT_LAT);
  const lng = clampCoordinate(longitude, -180, 180, DEFAULT_LNG);
  return `https://www.openstreetmap.org/?mlat=${lat.toFixed(5)}&mlon=${lng.toFixed(5)}#map=15/${lat.toFixed(5)}/${lng.toFixed(5)}`;
}

function buildNavHtml(
  config: SchoolConfig,
  activeFile: Exclude<ExportFileName, 'styles.css'>,
): string {
  const links: Array<{ file: Exclude<ExportFileName, 'styles.css'>; label: string }> = [
    { file: 'index.html', label: 'Home' },
    { file: 'about.html', label: 'About Us' },
    { file: 'academics.html', label: 'Academics' },
    { file: 'faculty.html', label: 'Faculty' },
    { file: 'gallery.html', label: 'Gallery' },
    { file: 'location.html', label: 'Location' },
  ];

  const navItems = links
    .map((link) => {
      const currentAttr =
        link.file === activeFile
          ? ' class="nav-link is-active" aria-current="page"'
          : ' class="nav-link"';
      return `          <a href="${link.file}"${currentAttr}>${link.label}</a>`;
    })
    .join('\n');

  return `  <header class="site-header">
    <div class="dhaka-ribbon" aria-hidden="true"></div>
    <div class="container header-inner">
      <a href="index.html" class="brand">
        <img src="images/mindlab-emblem.png" alt="${escapeHtml(config.name)} Emblem" class="brand-emblem" />
        <span class="brand-text">
          <span class="brand-name">${escapeHtml(config.name)}</span>
          <span class="brand-nepali">${escapeHtml(config.nepaliName)}</span>
        </span>
      </a>
      <nav class="site-nav" aria-label="Primary">
${navItems}
      </nav>
      <a href="location.html" class="btn-primary">Visit Campus</a>
    </div>
  </header>`;
}

function buildFooterHtml(config: SchoolConfig): string {
  return `  <footer class="site-footer">
    <div class="dhaka-ribbon" aria-hidden="true"></div>
    <div class="container footer-grid">
      <div>
        <p class="footer-brand">${escapeHtml(config.name)}</p>
        <p class="footer-nepali">${escapeHtml(config.nepaliName)}</p>
        <p class="footer-meta" style="margin-top:0.5rem">&ldquo;${escapeHtml(config.sanskritMotto)}&rdquo;</p>
        <p class="footer-meta">${escapeHtml(config.gradesSpan)} &middot; ${escapeHtml(config.academicSessionBS)}</p>
      </div>
      <div>
        <p class="footer-heading">Campus Address</p>
        <p class="footer-meta">${escapeHtml(config.streetAddress)}<br />${escapeHtml(config.cityRegion)}</p>
      </div>
      <div>
        <p class="footer-heading">Office Hours &amp; Contact</p>
        <p class="footer-meta">${escapeHtml(config.officeHours)}<br />${escapeHtml(config.phone)}</p>
      </div>
      <div>
        <p class="footer-heading">Pages</p>
        <ul class="footer-links">
          <li><a href="about.html">About Us</a></li>
          <li><a href="academics.html">Academics</a></li>
          <li><a href="faculty.html">Faculty</a></li>
          <li><a href="gallery.html">Gallery</a></li>
          <li><a href="location.html">Location</a></li>
        </ul>
      </div>
    </div>
    <div class="container footer-base">
      <span>&copy; ${new Date().getFullYear()} ${escapeHtml(config.name)}</span>
      <span>${escapeHtml(config.email)}</span>
    </div>
  </footer>`;
}

function wrapPage(
  config: SchoolConfig,
  pageTitle: string,
  activeFile: Exclude<ExportFileName, 'styles.css'>,
  bodyContent: string,
): string {
  const fullTitle =
    activeFile === 'index.html'
      ? `${escapeHtml(config.name)} — ${escapeHtml(config.gradesSpan)}`
      : `${escapeHtml(pageTitle)} — ${escapeHtml(config.name)}`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/png" href="images/mindlab-emblem.png" />
  <title>${fullTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
${buildNavHtml(config, activeFile)}

  <main>
${bodyContent}
  </main>

${buildFooterHtml(config)}
</body>
</html>
`;
}

export function generateStylesCss(): string {
  return `/* ==========================================================================
   Mind Lab Educational Institute — Nepali Heritage Static Stylesheet
   Pure Semantic HTML5 & Vanilla CSS (Zero Frameworks)
   ========================================================================== */

:root {
  --canvas: #faf7f2;
  --surface: #ffffff;
  --surface-muted: #f2ece1;
  --hairline: #e5ddd0;
  --ink: #17161f;
  --ink-muted: #524e59;

  /* Nepali Simrik Crimson, Himalayan Indigo & Marigold Gold */
  --accent: #b91c1c;
  --accent-hover: #991b1b;
  --indigo: #1e1b5e;
  --marigold: #c58b2a;

  --font-serif: "Fraunces", "Noto Sans Devanagari", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", "Noto Sans Devanagari", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, monospace;

  --container: 1180px;
  --radius: 6px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  color: var(--ink);
  background: var(--canvas);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
  text-decoration: none;
}

h1,
h2,
h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 500;
  line-height: 1.15;
  text-wrap: balance;
}

p {
  margin: 0;
}

.container {
  width: min(100% - 2.5rem, var(--container));
  margin-inline: auto;
}

/* Nepali Dhaka-Weave Ribbon */
.dhaka-ribbon {
  height: 5px;
  background-image: repeating-linear-gradient(
    90deg,
    #b91c1c 0px,
    #b91c1c 18px,
    #c58b2a 18px,
    #c58b2a 24px,
    #1e1b5e 24px,
    #1e1b5e 42px,
    #c58b2a 42px,
    #c58b2a 48px
  );
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(250, 247, 242, 0.95);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--hairline);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 4.75rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-emblem {
  width: 2.75rem;
  height: 2.75rem;
  object-fit: contain;
  background: #ffffff;
  border: 1px solid var(--hairline);
  border-radius: 8px;
  padding: 0.25rem;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: var(--font-serif);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--indigo);
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.brand-nepali {
  font-size: 0.72rem;
  color: var(--ink-muted);
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.nav-link {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--ink-muted);
  padding-block: 0.3rem;
  border-bottom: 2px solid transparent;
  transition: color 150ms ease, border-color 150ms ease;
  white-space: nowrap;
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.btn-primary,
.btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: var(--radius);
  white-space: nowrap;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
}

.btn-primary {
  background: var(--accent);
  color: #ffffff;
}

.btn-primary:hover {
  background: var(--accent-hover);
}

.btn-outline {
  border: 1px solid var(--hairline);
  background: var(--surface);
  color: var(--indigo);
}

.btn-outline:hover {
  border-color: var(--indigo);
}

/* Sections & Typography */
.section {
  padding-block: clamp(3.5rem, 6vw, 5.5rem);
  border-bottom: 1px solid var(--hairline);
}

.section-surface {
  background: var(--surface);
}

.kicker {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--accent);
  margin-bottom: 0.75rem;
}

.hero-title {
  font-size: clamp(2.4rem, 4.4vw, 3.75rem);
  letter-spacing: -0.025em;
  max-width: 18ch;
}

.page-title {
  font-size: clamp(2.1rem, 3.8vw, 3.25rem);
  letter-spacing: -0.02em;
  max-width: 22ch;
}

.section-title {
  font-size: clamp(1.6rem, 2.5vw, 2.25rem);
  letter-spacing: -0.015em;
}

.lead {
  margin-top: 1.15rem;
  font-size: 1.025rem;
  color: var(--ink-muted);
  max-width: 58ch;
}

.actions-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 1.5rem;
}

/* Grids & Layouts */
.split-grid {
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: end;
}

.hero-frame {
  margin-top: 2.5rem;
  border: 1px solid var(--hairline);
  border-radius: var(--radius);
  background: var(--surface);
  padding: 0.75rem;
}

.hero-frame img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.figure-caption {
  margin-top: 0.65rem;
  font-size: 0.8125rem;
  color: var(--ink-muted);
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.facts-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-top: 2.25rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--hairline);
}

.fact-value {
  font-family: var(--font-serif);
  font-size: 1.75rem;
  color: var(--indigo);
  font-variant-numeric: tabular-nums;
}

.fact-label {
  font-size: 0.8125rem;
  color: var(--ink-muted);
  margin-top: 0.25rem;
}

/* Faculty Portrait Grid */
.faculty-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-top: 2.25rem;
}

.faculty-card {
  background: var(--surface);
  border: 1px solid var(--hairline);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.faculty-photo {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: top;
  background: var(--surface-muted);
}

.faculty-monogram {
  width: 100%;
  aspect-ratio: 3 / 4;
  background: linear-gradient(135deg, #1e1b5e, #141145);
  color: #faf7f2;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 2rem;
}

.faculty-body {
  padding: 1rem;
}

.faculty-role {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent);
}

.faculty-name {
  margin-top: 0.25rem;
  font-family: var(--font-serif);
  font-size: 1.15rem;
}

.faculty-meta {
  margin-top: 0.5rem;
  font-size: 0.82rem;
  color: var(--ink-muted);
}

/* Numbered Editorial Rows */
.index-list {
  margin-top: 2rem;
  border-top: 1px solid var(--hairline);
}

.index-row {
  display: grid;
  grid-template-columns: 4rem 1.1fr 1.6fr;
  gap: 1.5rem;
  padding-block: 1.65rem;
  border-bottom: 1px solid var(--hairline);
  align-items: baseline;
}

.index-num {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--accent);
}

.index-row h3 {
  font-size: 1.35rem;
}

.index-row p {
  color: var(--ink-muted);
}

/* Gallery Grid */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-top: 2.25rem;
}

.gallery-card {
  margin: 0;
  background: var(--surface);
  border: 1px solid var(--hairline);
  border-radius: var(--radius);
  padding: 0.75rem;
}

.gallery-card.is-wide {
  grid-column: span 2;
}

.gallery-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.gallery-card.is-wide img {
  aspect-ratio: 16 / 9;
}

.gallery-card figcaption {
  padding-top: 0.85rem;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
}

/* Tables & Definition Lists */
.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1.75rem;
  font-variant-numeric: tabular-nums;
}

.data-table th,
.data-table td {
  text-align: left;
  padding: 0.9rem 0.75rem;
  border-bottom: 1px solid var(--hairline);
  font-size: 0.9375rem;
}

.data-table th {
  font-weight: 600;
  color: var(--indigo);
  font-size: 0.8125rem;
}

.mono {
  font-family: var(--font-mono);
  font-size: 0.875rem;
}

.dl-grid {
  margin: 0;
  border-top: 1px solid var(--hairline);
}

.dl-row {
  display: grid;
  grid-template-columns: 11rem 1fr;
  gap: 1rem;
  padding-block: 1rem;
  border-bottom: 1px solid var(--hairline);
}

.dl-row dt {
  font-size: 0.875rem;
  color: var(--ink-muted);
}

.dl-row dd {
  margin: 0;
  font-weight: 500;
}

/* Embedded Map */
.map-frame {
  border: 1px solid var(--hairline);
  border-radius: var(--radius);
  background: var(--surface);
  padding: 0.75rem;
}

.map-frame iframe {
  display: block;
  width: 100%;
  height: 460px;
  border: 0;
}

/* Footer */
.site-footer {
  background: var(--indigo);
  color: #faf7f2;
  padding-bottom: 2rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 0.8fr;
  gap: 2rem;
  padding-top: 3.25rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.footer-brand {
  font-family: var(--font-serif);
  font-size: 1.2rem;
  margin-bottom: 0.25rem;
}

.footer-nepali {
  font-size: 0.8rem;
  color: #f5d08a;
}

.footer-heading {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 600;
  color: #f5d08a;
  margin-bottom: 0.65rem;
}

.footer-meta {
  font-size: 0.875rem;
  color: rgba(250, 247, 242, 0.8);
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.45rem;
  font-size: 0.875rem;
  color: rgba(250, 247, 242, 0.82);
}

.footer-links a:hover {
  color: #f5d08a;
}

.footer-base {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.5rem;
  font-size: 0.8125rem;
  color: rgba(250, 247, 242, 0.68);
}

@media (max-width: 1024px) {
  .faculty-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .split-grid,
  .index-row,
  .facts-strip,
  .footer-grid,
  .gallery-grid {
    grid-template-columns: 1fr;
  }

  .gallery-card.is-wide {
    grid-column: auto;
  }

  .header-inner {
    flex-wrap: wrap;
    padding-block: 0.75rem;
    gap: 1rem;
  }
}

@media (max-width: 560px) {
  .faculty-grid {
    grid-template-columns: 1fr;
  }
}
`;
}

export function generateIndexHtml(config: SchoolConfig): string {
  const previewPhotos = GALLERY_PHOTOS.slice(1, 3);
  const featuredTeachers = TEACHERS.filter((t) => t.exportPhotoFilename).slice(0, 4);

  const body = `    <section class="section">
      <div class="container">
        <div class="split-grid">
          <div>
            <p class="kicker">${escapeHtml(config.sanskritMotto)} &middot; ${escapeHtml(config.academicSessionBS)} &middot; ${escapeHtml(config.gradesSpan)}</p>
            <h1 class="hero-title">Rooted in Nepali values, built for curious minds.</h1>
          </div>
          <div>
            <p class="lead">${escapeHtml(config.motto)}</p>
            <div class="actions-row">
              <a href="faculty.html" class="btn-primary">Meet Our Faculty</a>
              <a href="academics.html" class="btn-outline">Explore Academics</a>
            </div>
          </div>
        </div>

        <figure class="hero-frame">
          <img src="images/campus-courtyard.jpg" alt="Main campus courtyard of ${escapeHtml(config.name)}." />
          <figcaption class="figure-caption">
            <span>Fig. 01 &mdash; Main Academic Courtyard &amp; Assembly Lawn</span>
            <span>School Hours ${escapeHtml(config.schoolDayHours)}</span>
          </figcaption>
        </figure>

        <div class="facts-strip">
          ${SCHOOL_FACTS.slice(0, 4)
            .map(
              (fact) => `<div>
            <p class="fact-value">${escapeHtml(fact.value)}</p>
            <p class="fact-label">${escapeHtml(fact.label)} &middot; ${escapeHtml(fact.detail)}</p>
          </div>`,
            )
            .join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <p class="kicker">Our Educators &middot; शिक्षक परिवार</p>
        <h2 class="section-title">Guided by ${TEACHERS.length} dedicated local teachers.</h2>
        <div class="faculty-grid">
          ${featuredTeachers
            .map(
              (teacher) => `<article class="faculty-card">
            <img src="${escapeHtml(teacher.exportPhotoFilename ?? '')}" alt="${escapeHtml(teacher.name)}" class="faculty-photo" />
            <div class="faculty-body">
              <p class="faculty-role">${escapeHtml(teacher.role)}</p>
              <h3 class="faculty-name">${escapeHtml(teacher.name)}</h3>
              <p class="faculty-meta">${escapeHtml(teacher.address)}</p>
            </div>
          </article>`,
            )
            .join('\n          ')}
        </div>
        <div class="actions-row">
          <a href="faculty.html" class="btn-outline">View All ${TEACHERS.length} Teachers</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="kicker">Academic Divisions &middot; शैक्षिक तहहरू</p>
        <h2 class="section-title">Three Nepali learning stages, Nursery to SEE.</h2>
        <div class="index-list">
          ${ACADEMIC_DIVISIONS.map(
            (div) => `<div class="index-row">
            <span class="index-num">${escapeHtml(div.index)}</span>
            <div>
              <h3>${escapeHtml(div.name)}</h3>
              <p class="kicker" style="margin-top:0.25rem;margin-bottom:0">${escapeHtml(div.nepaliLabel)} &middot; ${escapeHtml(div.grades)}</p>
            </div>
            <p>${escapeHtml(div.summary)}</p>
          </div>`,
          ).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <p class="kicker">Campus Facilities</p>
        <h2 class="section-title">Bright spaces designed for focused study.</h2>
        <div class="gallery-grid">
          ${previewPhotos
            .map(
              (photo) => `<figure class="gallery-card">
            <img src="${escapeHtml(photo.exportFilename)}" alt="${escapeHtml(photo.alt)}" />
            <figcaption>
              <strong>${escapeHtml(photo.title)}</strong>
              <span class="kicker" style="margin:0">${escapeHtml(photo.figureNumber)} &middot; ${escapeHtml(photo.wing)}</span>
            </figcaption>
          </figure>`,
            )
            .join('\n          ')}
        </div>
      </div>
    </section>`;

  return wrapPage(config, 'Home', 'index.html', body);
}

export function generateAboutHtml(config: SchoolConfig): string {
  const body = `    <section class="section">
      <div class="container">
        <p class="kicker">About ${escapeHtml(config.name)} &middot; ${escapeHtml(config.nepaliName)}</p>
        <h1 class="page-title">Modern education grounded in Nepali sanskar.</h1>
        <p class="lead">${escapeHtml(config.motto)}</p>

        <figure class="hero-frame">
          <img src="images/library-hall.jpg" alt="Saraswati Reading Hall and Resource Library." />
          <figcaption class="figure-caption">
            <span>Saraswati Reading Hall &mdash; Academic Block</span>
            <span>Nepali, English &amp; SEE Reference Collection</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <p class="kicker">Educational Philosophy &middot; हाम्रो दृष्टिकोण</p>
        <h2 class="section-title">Three principles that guide every school day.</h2>
        <div class="index-list">
          ${SCHOOL_PRINCIPLES.map(
            (item) => `<div class="index-row">
            <span class="index-num">${escapeHtml(item.index)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.detail)}</p>
          </div>`,
          ).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container split-grid" style="align-items:start">
        <div>
          <p class="kicker">School Profile</p>
          <h2 class="section-title">Institutional facts.</h2>
          <dl class="dl-grid" style="margin-top:1.75rem">
            ${SCHOOL_FACTS.map(
              (fact) => `<div class="dl-row">
              <dt>${escapeHtml(fact.label)}</dt>
              <dd>${escapeHtml(fact.value)} <span class="kicker" style="margin-left:0.5rem">${escapeHtml(fact.detail)}</span></dd>
            </div>`,
            ).join('\n            ')}
          </dl>
        </div>
        <div>
          <p class="kicker">Teaching Faculty</p>
          <h2 class="section-title">Faculty roster (${TEACHERS.length}).</h2>
          <dl class="dl-grid" style="margin-top:1.75rem">
            ${TEACHERS.slice(0, 6)
              .map(
                (teacher) => `<div class="dl-row">
              <dt>${escapeHtml(teacher.role)}</dt>
              <dd>${escapeHtml(teacher.name)} <span class="kicker" style="margin-left:0.5rem">${escapeHtml(teacher.address)}</span></dd>
            </div>`,
              )
              .join('\n            ')}
          </dl>
          <div class="actions-row">
            <a href="faculty.html" class="btn-primary">View All ${TEACHERS.length} Teachers</a>
          </div>
        </div>
      </div>
    </section>`;

  return wrapPage(config, 'About Us', 'about.html', body);
}

export function generateAcademicsHtml(config: SchoolConfig): string {
  const body = `    <section class="section">
      <div class="container">
        <p class="kicker">Academics &middot; ${escapeHtml(config.gradesSpan)} &middot; CDC Nepal Curriculum</p>
        <h1 class="page-title">Structured Nepali curriculum from early childhood to SEE.</h1>
        <p class="lead">Every stage builds fluency in English and Nepali alongside strong mathematics, practical science, computer literacy, and moral education.</p>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <p class="kicker">Divisions &middot; शैक्षिक तहहरू</p>
        <h2 class="section-title">Three connected stages of study.</h2>
        <div class="index-list">
          ${ACADEMIC_DIVISIONS.map(
            (div) => `<div class="index-row">
            <span class="index-num">${escapeHtml(div.index)}</span>
            <div>
              <h3>${escapeHtml(div.name)}</h3>
              <p class="kicker" style="margin-top:0.25rem;margin-bottom:0">${escapeHtml(div.nepaliLabel)} &middot; ${escapeHtml(div.grades)}</p>
            </div>
            <div>
              <p>${escapeHtml(div.summary)}</p>
              <p class="kicker" style="margin-top:0.75rem;margin-bottom:0">${div.focusAreas.map(escapeHtml).join(' &middot; ')}</p>
            </div>
          </div>`,
          ).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="kicker">Departments</p>
        <h2 class="section-title">Core areas of study &amp; co-curriculars.</h2>
        <div class="index-list">
          ${ACADEMIC_DEPARTMENTS.map(
            (dept) => `<div class="index-row">
            <span class="index-num">${escapeHtml(dept.index)}</span>
            <div>
              <h3>${escapeHtml(dept.name)}</h3>
              <p class="kicker" style="margin-top:0.25rem;margin-bottom:0">${escapeHtml(dept.wing)}</p>
            </div>
            <p>${dept.courses.map(escapeHtml).join(' &middot; ')}</p>
          </div>`,
          ).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <p class="kicker">Daily Timetable &middot; आइतबार–शुक्रबार</p>
        <h2 class="section-title">Standard school day (${escapeHtml(config.schoolDayHours)}).</h2>
        <table class="data-table">
          <thead>
            <tr>
              <th>Time (NPT)</th>
              <th>Period / Session</th>
              <th>Overview</th>
            </tr>
          </thead>
          <tbody>
            ${DAILY_SCHEDULE.map(
              (row) => `<tr>
              <td class="mono">${escapeHtml(row.time)}</td>
              <td><strong>${escapeHtml(row.period)}</strong></td>
              <td>${escapeHtml(row.notes)}</td>
            </tr>`,
            ).join('\n            ')}
          </tbody>
        </table>
      </div>
    </section>`;

  return wrapPage(config, 'Academics', 'academics.html', body);
}

export function generateFacultyHtml(config: SchoolConfig): string {
  const body = `    <section class="section">
      <div class="container">
        <p class="kicker">Our Educators &middot; हाम्रा समर्पित शिक्षकहरू</p>
        <h1 class="page-title">The teachers guiding ${escapeHtml(config.name)}.</h1>
        <p class="lead">Meet our ${TEACHERS.length} dedicated faculty members from Kalyanpur, Mirchaiya, and Nagrain who mentor students with discipline and care.</p>

        <div class="faculty-grid">
          ${TEACHERS.map((teacher) => {
            const visual = teacher.exportPhotoFilename
              ? `<img src="${escapeHtml(teacher.exportPhotoFilename)}" alt="Portrait of ${escapeHtml(teacher.name)}" class="faculty-photo" />`
              : `<div class="faculty-monogram" aria-label="${escapeHtml(teacher.name)}">${escapeHtml(getInitials(teacher.name))}</div>`;
            const contactLine = '<p class="faculty-meta">Contact via School Office</p>';
            return `<article class="faculty-card">
            ${visual}
            <div class="faculty-body">
              <p class="faculty-role">${escapeHtml(teacher.role)}</p>
              <h2 class="faculty-name">${escapeHtml(teacher.name)}</h2>
              <p class="faculty-meta">${escapeHtml(teacher.address)}</p>
              ${contactLine}
            </div>
          </article>`;
          }).join('\n          ')}
        </div>
      </div>
    </section>`;

  return wrapPage(config, 'Faculty', 'faculty.html', body);
}

export function generateGalleryHtml(config: SchoolConfig): string {
  const body = `    <section class="section">
      <div class="container">
        <p class="kicker">Campus Gallery &middot; Six Plates</p>
        <h1 class="page-title">Campus halls, labs, and grounds.</h1>
        <p class="lead">A visual look at our assembly courtyard, Saraswati reading hall, science laboratory, Mithila art studio, assembly hall, and sports ground.</p>

        <div class="gallery-grid">
          ${GALLERY_PHOTOS.map(
            (photo) => `<figure class="gallery-card${photo.aspect === 'wide' ? ' is-wide' : ''}">
            <img src="${escapeHtml(photo.exportFilename)}" alt="${escapeHtml(photo.alt)}" />
            <figcaption>
              <div>
                <strong>${escapeHtml(photo.title)}</strong>
                <p class="kicker" style="margin-top:0.25rem;margin-bottom:0">${escapeHtml(photo.description)}</p>
              </div>
              <span class="mono" style="white-space:nowrap">${escapeHtml(photo.figureNumber)}</span>
            </figcaption>
          </figure>`,
          ).join('\n          ')}
        </div>
      </div>
    </section>`;

  return wrapPage(config, 'Gallery', 'gallery.html', body);
}

export function generateLocationHtml(config: SchoolConfig): string {
  const embedUrl = buildOsmEmbedUrl(config.latitude, config.longitude);
  const directUrl = buildOsmDirectUrl(config.latitude, config.longitude);

  const body = `    <section class="section">
      <div class="container">
        <p class="kicker">Where We Are Located &middot; ${escapeHtml(config.cityRegion)}</p>
        <h1 class="page-title">Campus map and directions.</h1>
        <p class="lead">Located at ${escapeHtml(config.streetAddress)}, ${escapeHtml(config.cityRegion)}. Parents and visitors are welcome Sunday through Friday during office hours.</p>

        <div class="map-frame" style="margin-top:2.25rem">
          <iframe
            title="Map of ${escapeHtml(config.name)}"
            src="${escapeHtml(embedUrl)}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
          <div class="figure-caption">
            <span>${escapeHtml(config.mapLabel)} &middot; ${config.latitude.toFixed(4)}&deg; N, ${Math.abs(config.longitude).toFixed(4)}&deg; ${config.longitude >= 0 ? 'E' : 'W'}</span>
            <a href="${escapeHtml(directUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">Open Larger Map</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container split-grid" style="align-items:start">
        <div>
          <p class="kicker">Address &amp; Hours</p>
          <h2 class="section-title">Visiting details.</h2>
          <dl class="dl-grid" style="margin-top:1.75rem">
            <div class="dl-row">
              <dt>Address</dt>
              <dd>${escapeHtml(config.streetAddress)}, ${escapeHtml(config.cityRegion)}</dd>
            </div>
            <div class="dl-row">
              <dt>Main Office</dt>
              <dd>${escapeHtml(config.officeHours)}</dd>
            </div>
            <div class="dl-row">
              <dt>School Day</dt>
              <dd>${escapeHtml(config.schoolDayHours)}</dd>
            </div>
            <div class="dl-row">
              <dt>Telephone</dt>
              <dd class="mono">${escapeHtml(config.phone)}</dd>
            </div>
            <div class="dl-row">
              <dt>Email</dt>
              <dd>${escapeHtml(config.email)}</dd>
            </div>
          </dl>
        </div>

        <div>
          <p class="kicker">Arrival &amp; Routes</p>
          <h2 class="section-title">Getting to campus.</h2>
          <dl class="dl-grid" style="margin-top:1.75rem">
            ${TRANSIT_ROUTES.map(
              (item) => `<div class="dl-row">
              <dt>${escapeHtml(item.mode)}</dt>
              <dd>${escapeHtml(item.route)} <span class="kicker" style="margin-left:0.5rem">${escapeHtml(item.walkTime)}</span></dd>
            </div>`,
            ).join('\n            ')}
          </dl>
        </div>
      </div>
    </section>`;

  return wrapPage(config, 'Location', 'location.html', body);
}

export function generateStaticSiteFiles(config: SchoolConfig): GeneratedStaticFile[] {
  return [
    {
      filename: 'index.html',
      language: 'html',
      description: 'Home page with Mind Lab hero, Nepali motto, featured faculty, and academics.',
      content: generateIndexHtml(config),
    },
    {
      filename: 'about.html',
      language: 'html',
      description: 'About Us page with Nepali educational principles, profile, and faculty overview.',
      content: generateAboutHtml(config),
    },
    {
      filename: 'academics.html',
      language: 'html',
      description: 'Academics page with CDC Nepal divisions, departments, and Sun–Fri timetable.',
      content: generateAcademicsHtml(config),
    },
    {
      filename: 'faculty.html',
      language: 'html',
      description: `Complete Faculty directory with all ${TEACHERS.length} Mind Lab teachers and portraits.`,
      content: generateFacultyHtml(config),
    },
    {
      filename: 'gallery.html',
      language: 'html',
      description: 'Campus Photo Gallery with architectural plates and figure captions.',
      content: generateGalleryHtml(config),
    },
    {
      filename: 'location.html',
      language: 'html',
      description: 'Location page with live OpenStreetMap embed for Kalyanpur, Siraha, Nepal.',
      content: generateLocationHtml(config),
    },
    {
      filename: 'styles.css',
      language: 'css',
      description: 'Complete Nepali heritage stylesheet — Simrik Crimson, Himalayan Indigo & Dhaka trim.',
      content: generateStylesCss(),
    },
  ];
}

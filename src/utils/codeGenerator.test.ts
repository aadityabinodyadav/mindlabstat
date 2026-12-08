import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SCHOOL_CONFIG,
  GALLERY_PHOTOS,
  TEACHERS,
  filterGalleryPhotos,
  filterTeachers,
} from '../data/schoolData';
import {
  buildOsmDirectUrl,
  buildOsmEmbedUrl,
  escapeHtml,
  generateStaticSiteFiles,
} from './codeGenerator';

test('escapeHtml neutralizes HTML special characters', () => {
  assert.equal(
    escapeHtml(`<script>"Mind Lab" & 'Siraha'</script>`),
    '&lt;script&gt;&quot;Mind Lab&quot; &amp; &#39;Siraha&#39;&lt;/script&gt;',
  );
});

test('buildOsmEmbedUrl computes valid bounding box around Kalyanpur, Siraha coordinates', () => {
  const url = buildOsmEmbedUrl(26.7635, 86.2035, 0.01);
  assert.ok(url.startsWith('https://www.openstreetmap.org/export/embed.html?bbox='));
  assert.ok(url.includes('marker=26.76350%2C86.20350'));
  assert.ok(url.includes('layer=mapnik'));
});

test('buildOsmDirectUrl handles out-of-range coordinates safely', () => {
  const url = buildOsmDirectUrl(Number.NaN, 999);
  assert.ok(url.includes('mlat=26.76350'));
  assert.ok(url.includes('mlon=180.00000'));
});

test('filterGalleryPhotos filters by category and preserves all items for All', () => {
  assert.equal(filterGalleryPhotos(GALLERY_PHOTOS, 'All').length, GALLERY_PHOTOS.length);
  const learningSpaces = filterGalleryPhotos(GALLERY_PHOTOS, 'Learning Spaces');
  assert.ok(learningSpaces.length > 0);
  assert.ok(learningSpaces.every((photo) => photo.category === 'Learning Spaces'));
});

test('filterTeachers filters by area and search query accurately', () => {
  assert.equal(filterTeachers(TEACHERS, 'All', '').length, 14);
  const kalyanpur = filterTeachers(TEACHERS, 'Kalyanpur', '');
  assert.equal(kalyanpur.length, 12);
  const searchByName = filterTeachers(TEACHERS, 'All', 'Chandani');
  assert.equal(searchByName.length, 1);
  assert.equal(searchByName[0].name, 'Chandani Kumari Yadav');
});

test('generateStaticSiteFiles emits all 7 standalone files with Mind Lab & faculty details', () => {
  const customConfig = {
    ...DEFAULT_SCHOOL_CONFIG,
    name: 'Mind Lab & Siraha Academy',
    streetAddress: 'Kalyanpur Ward 4, Siraha',
  };

  const files = generateStaticSiteFiles(customConfig);
  assert.deepEqual(
    files.map((file) => file.filename),
    [
      'index.html',
      'about.html',
      'academics.html',
      'faculty.html',
      'gallery.html',
      'location.html',
      'styles.css',
    ],
  );

  const indexFile = files.find((f) => f.filename === 'index.html');
  assert.ok(indexFile);
  assert.ok(indexFile.content.includes('Mind Lab &amp; Siraha Academy'));
  assert.ok(indexFile.content.includes('<link rel="stylesheet" href="styles.css" />'));
  assert.ok(indexFile.content.includes('images/mindlab-emblem.png'));

  const facultyFile = files.find((f) => f.filename === 'faculty.html');
  assert.ok(facultyFile);
  assert.ok(facultyFile.content.includes('Shiv Shankar Yadav'));
  assert.ok(facultyFile.content.includes('Chandani Kumari Yadav'));
  assert.ok(facultyFile.content.includes('Sudha Karki'));

  const locationFile = files.find((f) => f.filename === 'location.html');
  assert.ok(locationFile);
  assert.ok(locationFile.content.includes('<iframe'));
  assert.ok(locationFile.content.includes('openstreetmap.org/export/embed.html'));
  assert.ok(locationFile.content.includes('Kalyanpur Ward 4, Siraha'));

  const cssFile = files.find((f) => f.filename === 'styles.css');
  assert.ok(cssFile);
  assert.ok(cssFile.content.includes('--accent: #b91c1c;'));
  assert.ok(cssFile.content.includes('.dhaka-ribbon'));
});

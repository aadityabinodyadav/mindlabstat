export type PageId = 'home' | 'about' | 'academics' | 'faculty' | 'gallery' | 'location';

export type GalleryCategory = 'All' | 'Campus & Halls' | 'Learning Spaces' | 'Arts & Athletics';

export type FacultyAreaFilter = 'All' | 'Kalyanpur' | 'Mirchaiya & Nagrain';

export interface SchoolConfig {
  name: string;
  nepaliName: string;
  foundedYear: string;
  academicSessionBS: string;
  gradesSpan: string;
  sanskritMotto: string;
  motto: string;
  streetAddress: string;
  cityRegion: string;
  phone: string;
  email: string;
  officeHours: string;
  schoolDayHours: string;
  latitude: number;
  longitude: number;
  mapLabel: string;
}

export interface TeacherProfile {
  id: string;
  serialNo: number;
  name: string;
  role: string;
  address: string;
  areaGroup: Exclude<FacultyAreaFilter, 'All'>;
  photo: string | null;
  exportPhotoFilename: string | null;
}

export interface GalleryPhoto {
  id: string;
  figureNumber: string;
  title: string;
  wing: string;
  category: Exclude<GalleryCategory, 'All'>;
  src: string;
  exportFilename: string;
  alt: string;
  aspect: 'wide' | 'standard';
  description: string;
}

export interface AcademicDivision {
  id: 'preprimary' | 'basic' | 'secondary';
  index: string;
  name: string;
  nepaliLabel: string;
  grades: string;
  ages: string;
  classSize: string;
  summary: string;
  focusAreas: string[];
}

export interface AcademicDepartment {
  index: string;
  name: string;
  wing: string;
  courses: string[];
}

export interface DailyScheduleRow {
  time: string;
  period: string;
  notes: string;
}

export interface SchoolFact {
  label: string;
  value: string;
  detail: string;
}

export interface TransitRoute {
  mode: string;
  route: string;
  walkTime: string;
}

export const IMAGES = {
  logo: './src/assets/images/mindlab-logo.png',
  emblem: './src/assets/images/mindlab-emblem.png',
  campusHero: './src/assets/images/school_campus_hero_1796384714471.jpg',
  libraryHall: './src/assets/images/school_library_hall_1796384714718.jpg',
  scienceLab: './src/assets/images/school_science_lab_1796384714714.jpg',
  artStudio: './src/assets/images/school_art_studio_1796384718998.jpg',
  athleticsField: './src/assets/images/school_athletics_field_1796384716265.jpg',
  auditorium: './src/assets/images/school_auditorium_1796384723389.jpg',
} as const;

export const DEFAULT_SCHOOL_CONFIG: SchoolConfig = {
  name: 'Mind Lab Educational Institute',
  nepaliName: 'माइन्ड ल्याब एजुकेशनल इन्स्टिच्युट',
  foundedYear: '2072 B.S.',
  academicSessionBS: 'Session 2082/83 B.S.',
  gradesSpan: 'Nursery – Grade 10 (SEE)',
  sanskritMotto: 'विद्या ददाति विनयम्',
  motto:
    'Nurturing curious minds, disciplined character, and strong academic foundations in Kalyanpur, Siraha — blending modern inquiry with timeless Nepali values.',
  streetAddress: 'Kalyanpur Municipality, Siraha',
  cityRegion: 'Madhesh Province, Nepal',
  phone: '+977-33-554433 / +977-9817759268',
  email: 'info@mindlabinstitute.edu.np',
  officeHours: 'Sun–Fri, 09:30–16:00',
  schoolDayHours: 'Sun–Fri, 10:00–16:00',
  latitude: 26.7635,
  longitude: 86.2035,
  mapLabel: 'Mind Lab Educational Institute, Kalyanpur, Siraha',
};

export const FACULTY_AREA_FILTERS: FacultyAreaFilter[] = [
  'All',
  'Kalyanpur',
  'Mirchaiya & Nagrain',
];

export const TEACHERS: TeacherProfile[] = [
  {
    id: 'teacher-14',
    serialNo: 14,
    name: 'Shiv Shankar Yadav',
    role: 'Senior Faculty Member',
    address: 'Kalyanpur-4, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-14.jpg',
    exportPhotoFilename: 'images/teachers/teacher-14.jpg',
  },
  {
    id: 'teacher-7',
    serialNo: 7,
    name: 'Doma Pandit',
    role: 'Senior Faculty Member',
    address: 'Kalyanpur-11, Siraha',
    areaGroup: 'Kalyanpur',
    photo: null,
    exportPhotoFilename: null,
  },
  {
    id: 'teacher-8',
    serialNo: 8,
    name: 'Nand Kishor Mandal',
    role: 'Faculty Member',
    address: 'Mirchaiya-2, Siraha',
    areaGroup: 'Mirchaiya & Nagrain',
    photo: null,
    exportPhotoFilename: null,
  },
  {
    id: 'teacher-11',
    serialNo: 11,
    name: 'Ajay Mallik',
    role: 'Faculty Member',
    address: 'Kalyanpur-11, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-11.jpg',
    exportPhotoFilename: 'images/teachers/teacher-11.jpg',
  },
  {
    id: 'teacher-3',
    serialNo: 3,
    name: 'Ram Sogarath Mandal',
    role: 'Faculty Member',
    address: 'Nagrain-6',
    areaGroup: 'Mirchaiya & Nagrain',
    photo: './src/assets/images/teachers/teacher-3.jpg',
    exportPhotoFilename: 'images/teachers/teacher-3.jpg',
  },
  {
    id: 'teacher-10',
    serialNo: 10,
    name: 'Pinki Kumari Mandal',
    role: 'Faculty Member',
    address: 'Kalyanpur-1, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-10.jpg',
    exportPhotoFilename: 'images/teachers/teacher-10.jpg',
  },
  {
    id: 'teacher-12',
    serialNo: 12,
    name: 'Suresh Kumar Yadav',
    role: 'Faculty Member',
    address: 'Kalyanpur-4, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-12.jpg',
    exportPhotoFilename: 'images/teachers/teacher-12.jpg',
  },
  {
    id: 'teacher-5',
    serialNo: 5,
    name: 'Ashmit Kumar Mandal',
    role: 'Faculty Member',
    address: 'Kalyanpur-1, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-5.jpg',
    exportPhotoFilename: 'images/teachers/teacher-5.jpg',
  },
  {
    id: 'teacher-13',
    serialNo: 13,
    name: 'Mukesh Kumar Dhobi',
    role: 'Faculty Member',
    address: 'Kalyanpur-8, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-13.jpg',
    exportPhotoFilename: 'images/teachers/teacher-13.jpg',
  },
  {
    id: 'teacher-6',
    serialNo: 6,
    name: 'Sarita Kumari Thakur',
    role: 'Faculty Member',
    address: 'Kalyanpur-11, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-6.jpg',
    exportPhotoFilename: 'images/teachers/teacher-6.jpg',
  },
  {
    id: 'teacher-15',
    serialNo: 15,
    name: 'Riya Kumari Ray',
    role: 'Faculty Member',
    address: 'Kalyanpur-10, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-15.jpg',
    exportPhotoFilename: 'images/teachers/teacher-15.jpg',
  },
  {
    id: 'teacher-2',
    serialNo: 2,
    name: 'Chandani Kumari Yadav',
    role: 'Faculty Member',
    address: 'Kalyanpur-4, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-2.jpg',
    exportPhotoFilename: 'images/teachers/teacher-2.jpg',
  },
  {
    id: 'teacher-9',
    serialNo: 9,
    name: 'Bibekanand Das',
    role: 'Faculty Member',
    address: 'Kalyanpur-8, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-9.jpg',
    exportPhotoFilename: 'images/teachers/teacher-9.jpg',
  },
  {
    id: 'teacher-16',
    serialNo: 16,
    name: 'Sudha Karki',
    role: 'Faculty Member',
    address: 'Kalyanpur-1, Siraha',
    areaGroup: 'Kalyanpur',
    photo: './src/assets/images/teachers/teacher-16.jpg',
    exportPhotoFilename: 'images/teachers/teacher-16.jpg',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Campus & Halls',
  'Learning Spaces',
  'Arts & Athletics',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'courtyard',
    figureNumber: 'Fig. 01',
    title: 'Main Academic Courtyard & Assembly Lawn',
    wing: 'Central Campus',
    category: 'Campus & Halls',
    src: IMAGES.campusHero,
    exportFilename: 'images/campus-courtyard.jpg',
    alt: 'Main school courtyard with brick walkways and sunlit academic buildings.',
    aspect: 'wide',
    description:
      'Open morning assembly lawn where students gather for prayer, the National Anthem, and daily notices.',
  },
  {
    id: 'library',
    figureNumber: 'Fig. 02',
    title: 'Saraswati Reading Hall & Resource Library',
    wing: 'Academic Block · Level 2',
    category: 'Learning Spaces',
    src: IMAGES.libraryHall,
    exportFilename: 'images/library-hall.jpg',
    alt: 'Quiet timber-lined school reading hall with study tables and abundant daylight.',
    aspect: 'standard',
    description:
      'Reference books, Nepali and English literature, SEE preparation guides, and quiet study tables.',
  },
  {
    id: 'science',
    figureNumber: 'Fig. 03',
    title: 'Integrated Science & Practical Laboratory',
    wing: 'Science Wing · Room 204',
    category: 'Learning Spaces',
    src: IMAGES.scienceLab,
    exportFilename: 'images/science-lab.jpg',
    alt: 'Daylit chemistry, physics, and biology laboratory equipped with microscopes and benches.',
    aspect: 'standard',
    description:
      'Hands-on practical workspace supporting CDC Nepal Physics, Chemistry, and Biology curricula.',
  },
  {
    id: 'art',
    figureNumber: 'Fig. 04',
    title: 'Fine Arts, Mithila Craft & Creative Studio',
    wing: 'Creative Wing · Studio A',
    category: 'Arts & Athletics',
    src: IMAGES.artStudio,
    exportFilename: 'images/art-studio.jpg',
    alt: 'Bright student art and craft workshop with easels and wooden worktables.',
    aspect: 'standard',
    description:
      'Dedicated studio for Mithila painting, sketching, calligraphy, and cultural craft exhibitions.',
  },
  {
    id: 'auditorium',
    figureNumber: 'Fig. 05',
    title: 'Cultural & Academic Assembly Hall',
    wing: 'South Commons',
    category: 'Campus & Halls',
    src: IMAGES.auditorium,
    exportFilename: 'images/recital-hall.jpg',
    alt: 'Acoustic school auditorium for cultural programs, quiz contests, and parent meetings.',
    aspect: 'standard',
    description:
      'Venue for Saraswati Puja celebrations, inter-house quiz competitions, debates, and Parents Day.',
  },
  {
    id: 'athletics',
    figureNumber: 'Fig. 06',
    title: 'Sports Ground & Annual Athletics Track',
    wing: 'Campus Grounds',
    category: 'Arts & Athletics',
    src: IMAGES.athleticsField,
    exportFilename: 'images/athletics-field.jpg',
    alt: 'Open school sports ground and running track bordered by greenery.',
    aspect: 'wide',
    description:
      'Outdoor ground for football, volleyball, athletics, morning PT, and the Annual Sports Meet.',
  },
];

export const SCHOOL_PRINCIPLES = [
  {
    index: '०१.',
    title: 'Sanskar & Disciplined Character',
    detail:
      'Guided by "विद्या ददाति विनयम्" (Knowledge bestows humility), we pair modern academic rigor with respect for teachers, parents, and community heritage.',
  },
  {
    index: '०२.',
    title: 'Practical Inquiry & Conceptual Clarity',
    detail:
      'Instead of rote memorization alone, students build true understanding through science practicals, mathematics workshops, computer literacy, and interactive classroom discussions.',
  },
  {
    index: '०३.',
    title: 'Personal Mentorship in Every Classroom',
    detail:
      'Our fourteen dedicated educators from Kalyanpur and neighbouring Siraha communities know every learner personally and stay closely connected with guardians.',
  },
] as const;

export const SCHOOL_FACTS: SchoolFact[] = [
  { label: 'Academic Session', value: '2082/83 B.S.', detail: 'Bikram Sambat calendar' },
  { label: 'Dedicated Faculty', value: '14+', detail: 'Qualified local & regional educators' },
  { label: 'Grade Levels', value: 'Nursery – 10', detail: 'ECD, Basic & SEE preparation' },
  { label: 'Medium of Study', value: 'English', detail: 'With strong Nepali & Maithili roots' },
  { label: 'Curriculum Board', value: 'CDC Nepal', detail: 'Aligned with NEB / SEE standards' },
  { label: 'Location', value: 'Kalyanpur', detail: 'Siraha, Madhesh Province' },
];

export const ACADEMIC_DIVISIONS: AcademicDivision[] = [
  {
    id: 'preprimary',
    index: '०१.',
    name: 'Pre-Primary (ECD)',
    nepaliLabel: 'पूर्व-प्राथमिक तह',
    grades: 'Nursery, LKG & UKG',
    ages: 'Ages 3–5',
    classSize: 'Activity-led groups',
    summary:
      'Joyful Montessori-inspired early childhood learning focused on phonics, Nepali & English rhymes, numeracy, motor skills, and caring social habits.',
    focusAreas: [
      'English phonics, Devanagari अक्षर (Akshar) recognition, and storytelling',
      'Hands-on counting, shapes, and playful Montessori sorting activities',
      'Drawing, rhythm, singing, and supervised outdoor play',
      'Warm guardian communication and foundational hygiene & manners',
    ],
  },
  {
    id: 'basic',
    index: '०२.',
    name: 'Basic Level',
    nepaliLabel: 'आधारभूत तह',
    grades: 'Grades 1–8 (BLE)',
    ages: 'Ages 6–13',
    classSize: 'Guided cohorts',
    summary:
      'Strong core foundations across English, Nepali, Compulsory Mathematics, Science & Technology, Social Studies, and Computer Education leading up to the Grade 8 BLE.',
    focusAreas: [
      'Bilingual fluency in English and Nepali grammar, composition, and reading',
      'Step-by-step arithmetic, geometry, and analytical problem solving',
      'Integrated Science practicals, environment studies, and Health & PE',
      'Computer fundamentals, civic values, Mithila arts, and house competitions',
    ],
  },
  {
    id: 'secondary',
    index: '०३.',
    name: 'Secondary Level',
    nepaliLabel: 'माध्यमिक तह (SEE)',
    grades: 'Grades 9–10',
    ages: 'Ages 14–16',
    classSize: 'Focused SEE prep',
    summary:
      'Comprehensive Secondary Education Examination (SEE) preparation combining CDC Nepal core subjects, Optional Mathematics, Science practicals, and regular model assessments.',
    focusAreas: [
      'Compulsory & Optional Mathematics with structured problem-solving clinics',
      'Physics, Chemistry, and Biology lab practicals and project reports',
      'English & Nepali critical writing, literature, and examination strategy',
      'Weekly unit tests, terminal examinations, and individual guardian progress reviews',
    ],
  },
];

export const ACADEMIC_DEPARTMENTS: AcademicDepartment[] = [
  {
    index: '०१.',
    name: 'English & Nepali Languages',
    wing: 'Humanities Block',
    courses: ['English Grammar & Literature', 'नेपाली व्याकरण र साहित्य', 'Public Speaking & Essay Craft'],
  },
  {
    index: '०२.',
    name: 'Mathematics & Computer Science',
    wing: 'Academic Wing',
    courses: ['Compulsory Mathematics', 'Optional Mathematics', 'Computer Fundamentals & Coding'],
  },
  {
    index: '०३.',
    name: 'Science & Technology',
    wing: 'Science Laboratory',
    courses: ['Physics & Optics', 'Chemistry Practicals', 'Biology & Environmental Science'],
  },
  {
    index: '०४.',
    name: 'Social Studies & Moral Education',
    wing: 'Humanities Block',
    courses: ['History & Geography of Nepal', 'Civics & Economics', 'नैतिक शिक्षा (Moral Values)'],
  },
  {
    index: '०५.',
    name: 'Mithila Art, Music & Culture',
    wing: 'Creative Studio',
    courses: ['Mithila Folk Art & Drawing', 'Cultural Dance & Music', 'Saraswati Puja & Literary Clubs'],
  },
  {
    index: '०६.',
    name: 'Sports & Co-Curriculars',
    wing: 'Campus Grounds',
    courses: ['Inter-House Quiz & Debate', 'Football, Volleyball & Athletics', 'Morning PT & Scout Values'],
  },
];

export const DAILY_SCHEDULE: DailyScheduleRow[] = [
  {
    time: '10:00 – 10:15',
    period: 'Morning Assembly (प्रार्थना सभा)',
    notes: 'National Anthem ("सयौँ थुँगा फूलका हामी"), morning prayer, pledge & notices',
  },
  { time: '10:15 – 11:00', period: 'First Period', notes: 'Mathematics or Compulsory Science' },
  { time: '11:00 – 11:45', period: 'Second Period', notes: 'English Language & Literature' },
  { time: '11:45 – 12:30', period: 'Third Period', notes: 'Nepali (नेपाली) or Social Studies' },
  { time: '12:30 – 13:15', period: 'Fourth Period', notes: 'Optional Mathematics, Computer, or Science Lab' },
  {
    time: '13:15 – 13:55',
    period: 'Tiffin & Midday Break (खाजा समय)',
    notes: 'Nutritious tiffin break, courtyard rest, and library reading',
  },
  { time: '13:55 – 14:40', period: 'Fifth Period', notes: 'Core subject seminar or guided classwork' },
  { time: '14:40 – 15:20', period: 'Sixth Period', notes: 'Moral Education, Health & PE, or Creative Arts' },
  {
    time: '15:20 – 16:00',
    period: 'Seventh Period & ECA',
    notes: 'Homework check, Friday House Quiz / Sports, and safe dismissal',
  },
];

export const TRANSIT_ROUTES: TransitRoute[] = [
  {
    mode: 'Kalyanpur Bazaar',
    route: 'Central Kalyanpur Municipality Chowk, Siraha',
    walkTime: '5 min walk',
  },
  {
    mode: 'East–West Highway',
    route: 'Mirchaiya Chowk via Kalyanpur Link Road',
    walkTime: '15–20 min drive',
  },
  {
    mode: 'Postal Highway',
    route: 'Hulaki Rajmarga connection towards Siraha & Janakpur',
    walkTime: 'Direct road access',
  },
  {
    mode: 'School Transport',
    route: 'Serving Kalyanpur Wards 1–12, Mirchaiya & Nagrain routes',
    walkTime: 'Daily pick-up & drop',
  },
];

export function filterGalleryPhotos(
  photos: GalleryPhoto[],
  category: GalleryCategory,
): GalleryPhoto[] {
  if (category === 'All') {
    return photos;
  }
  return photos.filter((photo) => photo.category === category);
}

export function filterTeachers(
  teachers: TeacherProfile[],
  area: FacultyAreaFilter,
  query: string,
): TeacherProfile[] {
  const normalizedQuery = query.trim().toLowerCase();
  return teachers.filter((teacher) => {
    const matchesArea = area === 'All' || teacher.areaGroup === area;
    if (!matchesArea) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      teacher.name.toLowerCase().includes(normalizedQuery) ||
      teacher.address.toLowerCase().includes(normalizedQuery) ||
      teacher.role.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ML';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

import type { ProjectItem } from '../types/portfolio';
import ekhayaDashboardImg from '../assets/images/ekhaya_dashboard_ui_1796321467033.jpg';
import ekhayaMobileImg from '../assets/images/ekhaya_mobile_app_1796321466744.jpg';
import ekhayaOperationsImg from '../assets/images/ekhaya_operations_view_1796321468706.jpg';
import ekhayaCampusHeroImg from '../assets/images/ekhaya/campus-hero.jpg';
import ekhayaBedroomImg from '../assets/images/ekhaya/bedroom.webp';
import ekhayaKitchenImg from '../assets/images/ekhaya/kitchen.webp';
import ekhayaBathroomImg from '../assets/images/ekhaya/bathroom.webp';
import ekhayaCommunalKitchensImg from '../assets/images/ekhaya/communal-kitchens.webp';
import ekhayaStudyCentreImg from '../assets/images/ekhaya/study-centre.webp';
import ekhayaStudentLoungeImg from '../assets/images/ekhaya/student-lounge.webp';
import ekhayaRecreationImg from '../assets/images/ekhaya/recreation.webp';
import ekhayaSecurityEntranceImg from '../assets/images/ekhaya/security-entrance.webp';
import tourismAceItImg from '../assets/images/tourism_aceit_ui_1796321467496.jpg';
import khulebuseImg from '../assets/images/khulebuse_ordering_ui_1796321469056.jpg';

/**
 * Editable Projects Portfolio Data
 * ---------------------------------------------------------------------------
 * Update project descriptions, add real GitHub repository URLs or live demo
 * links when ready, and replace or append screenshots in the `gallery` array.
 * Leave `githubUrl` or `demoUrl` empty ("") to keep unready links hidden.
 */
export const portfolioProjects: ProjectItem[] = [
  {
    id: 'ekhaya-student-village',
    slug: 'ekhaya-student-village',
    title: 'eKhaya Student Village Management Platform',
    tagline:
      'Integrated property operations software for student residences, allocations, finance, maintenance, and campus security.',
    status: 'In development',
    filterTags: ['In Development', 'Web & Android', 'UI/UX Design'],
    featured: true,
    year: 'Ongoing Build',
    role: 'Creator · Concept, UI/UX & Application Development',
    overview:
      'A student accommodation management software project designed to manage student residences, accommodation allocations, finance, maintenance and security operations.',
    problemContext:
      'Student accommodation providers often rely on fragmented spreadsheets, manual paper logs, and disconnected messaging channels to coordinate room placements, transfers, maintenance tickets, and gate access. eKhaya explores a unified digital workflow tailored to student village operations.',
    features: [
      'Student management and resident profile records',
      'Accommodation and bed allocation tracking',
      'Room and residence transfer workflows',
      'Payments and financial records organization',
      'Maintenance requests logging and status tracking',
      'Security management and visitor/access oversight',
      'Administrative dashboards for residence coordinators',
    ],
    technologies: [
      'Kotlin',
      'Android development',
      'React',
      'TypeScript',
      'UI/UX Prototyping',
    ],
    logoUrl: './assets/aistudio/IMG-20260523-WA0054_25155c57.jpg',
    logoAlt: 'eKhaya Student Village — Live, Learn, Belong official logo',
    gallery: [
      {
        src: ekhayaDashboardImg,
        alt: 'eKhaya Student Village administrative dashboard interface concept',
        caption:
          'SMP Administrative Dashboard — Residence occupancy overview, bed allocation status, and active maintenance queue.',
      },
      {
        src: ekhayaMobileImg,
        alt: 'eKhaya Student Village Android resident companion screen concept',
        caption:
          'Android Companion App — Resident room assignment card, digital check-in state, and security pass.',
      },
      {
        src: ekhayaOperationsImg,
        alt: 'eKhaya Student Village finance, transfers, and security operations view',
        caption:
          'Operations Ledger View — Financial payment records, room transfer approvals, and gate security logs.',
      },
      {
        src: ekhayaCampusHeroImg,
        alt: 'eKhaya Student Village modern residential blocks campus render at golden hour',
        caption:
          'Target Residence Environment — Purpose-built 8-block, 1,152-bed student housing architecture that the platform supports.',
      },
      {
        src: './assets/aistudio/IMG-20260523-WA0054_25155c57.jpg',
        alt: 'eKhaya Student Village official emblem — Live, Learn, Belong',
        caption:
          'Brand Identity — eKhaya Student Village emblem (“Live · Learn · Belong”) pairing purple, orange, and green with deep charcoal.',
      },
    ],
    githubUrl: 'https://github.com/thuberhmunturh03-hue/Thubelihle-Mdluli',
    demoUrl: 'https://ekhayastudentvillage.lovable.app/',
  },
  {
    id: 'ekhaya-accommodation-concept',
    slug: 'ekhaya-accommodation-concept',
    title: 'eKhaya Student Village — Accommodation Design Concept',
    tagline:
      'Purpose-built student housing design concept & showcase website for an 8-block, 1,152-bed South African student residence in KaDlangezwa, KwaZulu-Natal.',
    status: 'Design & Web Showcase',
    filterTags: ['Concept', 'UI/UX Design'],
    featured: false,
    year: 'Live Concept Site',
    role: 'Founder · Product Vision & Web Experience Design',
    overview:
      'A complete student accommodation design concept ("Live · Learn · Belong") pairing safe, affordable residence architecture—bedrooms, kitchens, study centres, lounges, and recreation courts—with an interactive online application and residence showcase.',
    problemContext:
      'South African students in KwaZulu-Natal often face limited access to accredited, secure, study-oriented housing close to campus. Inspired by Summerstrand Phase 3 Residence at Nelson Mandela University, this concept models a scalable, community-centred village paired with a digital student onboarding experience.',
    features: [
      'Masterplanned 8-block, 3-floor village supporting 1,152 student beds',
      'Furnished twin bedrooms with individual study desks, wardrobes, and charging points',
      'Shared kitchens, communal dining halls, study centres, and fibre Wi-Fi connectivity',
      '24-hour guarded access control, CCTV coverage, backup power, and backup water',
      'On-site netball court, soccer field, student lounge, and online application flow',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'UI/UX Design',
      'Architectural Visualization',
    ],
    logoUrl: './assets/aistudio/IMG-20260523-WA0054_25155c57.jpg',
    logoAlt: 'eKhaya Student Village logo',
    gallery: [
      {
        src: ekhayaCampusHeroImg,
        alt: 'eKhaya Student Village campus exterior at golden hour showing Residential Blocks A, B, and C',
        caption:
          'Village Exterior — Purpose-built residential blocks in KaDlangezwa featuring purple, orange, and amber architectural accents.',
      },
      {
        src: ekhayaBedroomImg,
        alt: 'eKhaya Student Village furnished twin student bedroom interior',
        caption:
          'Student Bedroom — Two single beds, dedicated study desks, wardrobes, bookshelves, and motion-sensor lighting.',
      },
      {
        src: ekhayaKitchenImg,
        alt: 'eKhaya Student Village modern unit kitchen interior',
        caption:
          'Unit Kitchen — Four-plate stove, double-door refrigerator, built-in cabinetry, and student dining counter.',
      },
      {
        src: ekhayaBathroomImg,
        alt: 'eKhaya Student Village clean unit bathroom facilities',
        caption:
          'Shared Bathroom — Dual showers, toilets, wash basins, mirrors, and ventilated drying racks per unit.',
      },
      {
        src: ekhayaStudyCentreImg,
        alt: 'eKhaya Student Village quiet academic study centre',
        caption:
          'Academic Study Centre — Quiet, well-lit workspaces paired with village-wide fibre Wi-Fi.',
      },
      {
        src: ekhayaStudentLoungeImg,
        alt: 'eKhaya Student Village modern student lounge space',
        caption:
          'Student Lounge — Comfortable social lounge designed for community connection and relaxation.',
      },
      {
        src: ekhayaCommunalKitchensImg,
        alt: 'eKhaya Student Village communal shared kitchen',
        caption:
          'Communal Kitchens — Additional shared cooking and meal preparation spaces across the residence.',
      },
      {
        src: ekhayaRecreationImg,
        alt: 'eKhaya Student Village outdoor netball court and recreation field',
        caption:
          'Recreation Grounds — On-site netball court, soccer field, and landscaped outdoor gathering areas.',
      },
      {
        src: ekhayaSecurityEntranceImg,
        alt: 'eKhaya Student Village 24-hour controlled security entrance gate',
        caption:
          '24-Hour Security Gate — Controlled biometric access, perimeter CCTV monitoring, and monitored parking bays.',
      },
    ],
    githubUrl: '',
    demoUrl: 'https://ekhayastudentvillage.lovable.app/',
  },
  {
    id: 'tourism-ace-it',
    slug: 'tourism-ace-it',
    title: 'Tourism Ace-It',
    tagline:
      'Educational technology concept designed to help Tourism learners study and interact with learning materials.',
    status: 'Developing / conceptual',
    filterTags: ['Concept', 'UI/UX Design'],
    featured: false,
    year: 'Concept & Study',
    role: 'Concept Design & Learning Structure',
    overview:
      'An educational technology concept designed to help Tourism learners study and interact with learning materials in a structured, accessible digital workspace.',
    problemContext:
      'Tourism learners often prepare across dense printed notes and scattered revision sheets. Tourism Ace-It explores structured topic modules, concise terminology review, and self-paced interactive study prompts.',
    features: [
      'Topic-by-topic Tourism curriculum breakdown',
      'Interactive study cards and key term flashcards',
      'Self-check revision quizzes for learners',
      'Clean mobile- and tablet-friendly study layout',
    ],
    technologies: [
      'HTML & CSS',
      'JavaScript',
      'Responsive Web Design',
      'UI/UX Prototyping',
    ],
    gallery: [
      {
        src: tourismAceItImg,
        alt: 'Tourism Ace-It educational tablet interface concept',
        caption:
          'Learning Workspace Concept — Modular Tourism chapters, flashcard decks, and daily revision prompts.',
      },
    ],
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'khulebuse-restaurant',
    slug: 'khulebuse-restaurant',
    title: 'Khulebuse Restaurant Ordering Platform',
    tagline:
      'Restaurant ordering application concept supporting menu browsing, order customization, collection, and delivery options.',
    status: 'Concept / development project',
    filterTags: ['Concept', 'Web & Android', 'UI/UX Design'],
    featured: false,
    year: 'Concept & Prototype',
    role: 'Product Concept & Interface Design',
    overview:
      'A restaurant ordering application concept with menu browsing, ordering, collection and delivery options tailored for clear, friction-free customer ordering.',
    problemContext:
      'Local food businesses need straightforward digital ordering flows where customers can browse dishes clearly, customize items, and choose between in-store collection or local delivery without clutter.',
    features: [
      'Categorized digital menu browsing experience',
      'Item customization and order note selection',
      'Collection and delivery fulfilment selector',
      'Clear order summary prior to checkout',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'UI/UX Design',
    ],
    gallery: [
      {
        src: khulebuseImg,
        alt: 'Khulebuse Restaurant mobile ordering interface concept',
        caption:
          'Mobile Ordering Concept — Collection and delivery toggle, categorized menu cards, and order customization.',
      },
    ],
    githubUrl: '',
    demoUrl: '',
  },
];

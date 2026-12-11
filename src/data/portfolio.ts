export type TabId =
  | 'home'
  | 'about'
  | 'experience'
  | 'expertise'
  | 'certificates'
  | 'contact';

export interface NavItem {
  id: TabId;
  label: string;
  href: string;
  subtitle: string;
}

export interface ExperienceGalleryPhoto {
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
}

export interface ExperienceItem {
  id: string;
  numeral: string;
  title: string;
  role: string;
  badge?: string;
  image: string;
  imageAlt: string;
  isPortrait?: boolean;
  gallery?: ExperienceGalleryPhoto[];
  responsibilities: string[];
}

export interface ExpertiseItem {
  id: string;
  index: string;
  title: string;
  iconName:
    | 'calendar'
    | 'users'
    | 'handshake'
    | 'clock'
    | 'layers'
    | 'message'
    | 'palette'
    | 'utensils'
    | 'compass';
  summary: string;
  focusPoints: string[];
  appliedIn: string[];
}

export interface CreativeInterest {
  id: string;
  index: string;
  title: string;
  image: string;
  imageAlt: string;
}

export interface CertificateItem {
  id: string;
  index: string;
  eventTitle: string;
  credentialType: string;
  image?: string;
  imageAlt?: string;
  role?: string;
  organizer?: string;
  association?: string;
  venue?: string;
  date?: string;
}

export interface HostedEventPoster {
  id: string;
  index: string;
  title: string;
  role: string;
  presenter: string;
  date: string;
  venue: string;
  poster: string;
  posterAlt: string;
  highlights: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home', subtitle: 'Flagship Portfolio' },
  { id: 'about', label: 'About', href: '#about', subtitle: 'The Curator' },
  { id: 'experience', label: 'Experience', href: '#experience', subtitle: 'My Journey' },
  { id: 'expertise', label: 'Expertise', href: '#expertise', subtitle: 'Capabilities' },
  { id: 'certificates', label: 'Certificates', href: '#certificates', subtitle: 'Recognition' },
  { id: 'contact', label: 'Contact', href: '#contact', subtitle: 'Get in Touch' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Bhuvi Porwal, an Event Management student at AAFT, Noida, with a passion for designing and executing meaningful experiences.",
  'My journey has given me opportunities to explore weddings, live concerts, corporate events, exhibitions, and cultural gatherings.',
  'I enjoy working behind the scenes, coordinating different elements, collaborating with teams, and ensuring that every detail contributes to a memorable experience.',
  "For me, event management is more than planning an occasion. It's about creating emotions, connections, and memories.",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infinity-eventz',
    numeral: 'I',
    title: 'Infinity Eventz',
    role: 'Event Manager Intern',
    badge: 'Internship',
    image: '/images/exp-internship.jpg',
    imageAlt: 'Evening camp hospitality and dining pavilion setup coordinated on-ground',
    isPortrait: true,
    responsibilities: [
      'Event planning.',
      'Event coordinating.',
      'Event executing.',
      'Vendor management.',
      'On-ground operations.',
    ],
  },
  {
    id: 'wedding-events',
    numeral: 'II',
    title: 'Wedding Events',
    role: 'Event Management Team Member',
    image: '/images/exp-wedding.jpg',
    imageAlt: 'Outdoor wedding floral photo frame décor with white roses and brass candle lanterns',
    isPortrait: true,
    responsibilities: [
      'Assisted in planning and execution of décor.',
      'Hospitality management.',
      'Vendor coordination.',
      'Photography management.',
      'Guest experience management.',
    ],
  },
  {
    id: 'hariharan-concert',
    numeral: 'III',
    title: "Hariharan Ji's Live Concert",
    role: 'Volunteer',
    image: '/images/exp-concert.jpg',
    imageAlt: 'Hariharan Ji performing live on stage with concert lighting',
    isPortrait: true,
    responsibilities: [
      'Supported backstage operations.',
      'Crowd control.',
      'Artist management.',
      'Seating coordination.',
      'Ticket verification.',
    ],
  },
  {
    id: 'concerts-conclaves-cultural',
    numeral: 'IV',
    title: 'Concerts, Conclaves & Cultural Events',
    role: 'Event Assistant',
    image: '/images/concert-1.jpg',
    imageAlt: 'Live concert stage performance with red spotlighting, LED screens, and crowd energy',
    gallery: [
      {
        src: '/images/concert-1.jpg',
        alt: 'Live concert performer greeting the audience under red stage lights',
      },
      {
        src: '/images/concert-2.jpg',
        alt: 'High-energy live concert performance surrounded by red stage smoke and spotlights',
      },
      {
        src: '/images/concert-3.jpg',
        alt: 'Live concert stage bathed in lavender-blue lighting with crowd cheering',
      },
    ],
    responsibilities: [
      'Event setup.',
      'Guest support.',
      'Registration desks.',
      'Technical coordination.',
    ],
  },
  {
    id: 'corporate-expo',
    numeral: 'V',
    title: 'Corporate Events & Expo Events',
    role: 'Event Volunteer',
    image: '/images/exp-corporate.jpg',
    imageAlt: 'Corporate and expo stage event with dignitaries and formal presentation',
    responsibilities: [
      'Exhibitor support.',
      'Booth coordination.',
      'Registration counters.',
      'Ushering.',
      'Visitor engagement.',
    ],
  },
  {
    id: 'halloween-haunted-hallways',
    numeral: 'VI',
    title: 'Halloween: Haunted Hallways',
    role: 'Event Coordinator & Team Member',
    badge: 'AAFT Event',
    image: '/images/halloween-1.jpg',
    imageAlt:
      'Organizing team in themed Halloween costumes on stage at AAFT Halloween: Haunted Hallways',
    gallery: [
      {
        src: '/images/halloween-1.jpg',
        alt: 'Organizing team in themed Halloween costumes on stage at AAFT Halloween: Haunted Hallways',
        fit: 'contain',
      },
      {
        src: '/images/halloween-2.jpg',
        alt: 'Event crew and participants celebrating together at Halloween: Haunted Hallways under dramatic stage lighting',
        fit: 'contain',
      },
    ],
    responsibilities: [
      'Themed décor & haunted zone styling.',
      'Stage & costume showcase coordination.',
      'Lighting, props & atmosphere setup.',
      'Crowd engagement & guest flow management.',
    ],
  },
];

export const EXPERTISE_AREAS: ExpertiseItem[] = [
  {
    id: 'planning',
    index: '01',
    title: 'Event Planning & Coordination',
    iconName: 'calendar',
    summary:
      'Translating creative event concepts into organized, seamless execution—coordinating décor, setup, and on-ground flow from start to finish.',
    focusPoints: [
      'Planning and executing wedding décor elements',
      'Coordinating event setup and operational flow',
      'Supporting registration desks and stage-side readiness',
    ],
    appliedIn: ['Infinity Eventz (Internship)', 'Wedding Events', 'Concerts, Conclaves & Cultural Events'],
  },
  {
    id: 'hospitality',
    index: '02',
    title: 'Guest & Hospitality Management',
    iconName: 'users',
    summary:
      'Ensuring every attendee feels welcomed and cared for through attentive hospitality, smooth arrival management, and thoughtful guest support.',
    focusPoints: [
      'Managing guest experience and hospitality flow',
      'Leading registration desks, ushering, and seating coordination',
      'Driving warm visitor engagement across event spaces',
    ],
    appliedIn: ['Wedding Events', 'Corporate Events & Expo Events', 'Cultural Events'],
  },
  {
    id: 'vendor-coord',
    index: '03',
    title: 'Vendor Coordination',
    iconName: 'handshake',
    summary:
      'Aligning multiple creative and operational partners so décor, photography, booths, and service teams deliver harmoniously.',
    focusPoints: [
      'Coordinating wedding vendors and photography teams',
      'Supporting exhibitors and managing booth coordination',
      'Keeping external teams aligned with venue timelines',
    ],
    appliedIn: ['Infinity Eventz (Internship)', 'Wedding Events', 'Corporate Events & Expo Events'],
  },
  {
    id: 'time',
    index: '04',
    title: 'Time Management',
    iconName: 'clock',
    summary:
      'Balancing simultaneous on-ground responsibilities, setup milestones, and live schedules calmly without compromising attention to detail.',
    focusPoints: [
      'Synchronizing registration, ticketing, and seating timelines',
      'Keeping backstage and floor transitions on schedule',
      'Prioritizing fast-moving tasks during live events',
    ],
    appliedIn: ["Hariharan Ji's Live Concert", 'Concerts & Conclaves'],
  },
  {
    id: 'team',
    index: '05',
    title: 'Team Collaboration',
    iconName: 'layers',
    summary:
      'Working closely alongside fellow coordinators, backstage crews, technical staff, and hospitality volunteers to deliver unified experiences.',
    focusPoints: [
      'Collaborating as an Event Management Team Member',
      'Partnering with backstage and technical coordination teams',
      'Coordinating across volunteer desks and floor zones',
    ],
    appliedIn: ['Infinity Eventz (Internship)', 'Wedding Events', "Hariharan Ji's Live Concert", 'Corporate & Expo Events'],
  },
  {
    id: 'communication',
    index: '06',
    title: 'Communication Skills',
    iconName: 'message',
    summary:
      'Clear, composed, and empathetic communication with guests, artists, exhibitors, and behind-the-scenes teams.',
    focusPoints: [
      'Supporting artist management and backstage communication',
      'Guiding visitors, guests, and exhibitors clearly',
      'Relaying updates swiftly across coordination desks',
    ],
    appliedIn: ["Hariharan Ji's Live Concert", 'Corporate Events & Expo Events'],
  },
  {
    id: 'creativity',
    index: '07',
    title: 'Creativity & Art Concepts',
    iconName: 'palette',
    summary:
      'Bringing visual sensitivity, aesthetic warmth, and artistic perspective—rooted in painting and creative exploration—to event environments.',
    focusPoints: [
      'Contributing to décor styling and visual atmosphere',
      'Drawing inspiration from painting and creative art forms',
      'Exploring diverse event settings for fresh spatial ideas',
    ],
    appliedIn: ['Wedding Events', 'Beyond the Events'],
  },
  {
    id: 'culinary',
    index: '08',
    title: 'Culinary Skills',
    iconName: 'utensils',
    summary:
      'A keen appreciation for cuisine, flavor, and dining presentation that enriches hospitality curation and guest dining experiences.',
    focusPoints: [
      'Cooking and experimenting with diverse cuisines',
      'Understanding guest hospitality and dining sensibilities',
      'Connecting culinary details to memorable event moments',
    ],
    appliedIn: ['Beyond the Events', 'Guest & Hospitality Management'],
  },
  {
    id: 'logistics',
    index: '09',
    title: 'Vendor & Logistics Support',
    iconName: 'compass',
    summary:
      'Hands-on operational support behind the scenes—from crowd flow and ticket verification to technical and booth logistics.',
    focusPoints: [
      'Supporting backstage operations and crowd control',
      'Managing ticket verification and registration counters',
      'Assisting with technical and exhibitor booth coordination',
    ],
    appliedIn: ['Infinity Eventz (Internship)', "Hariharan Ji's Live Concert", 'Concerts & Conclaves', 'Expo Events'],
  },
];

export const CREATIVE_INTERESTS: CreativeInterest[] = [
  {
    id: 'cooking',
    index: '01',
    title: 'Cooking and experimenting with cuisines.',
    image: '/images/interest-cooking.jpg',
    imageAlt: 'Culinary spices, turmeric, cinnamon sticks, garlic, and fresh rosemary on a wooden board',
  },
  {
    id: 'painting',
    index: '02',
    title: 'Painting and creative art forms.',
    image: '/images/interest-painting.jpg',
    imageAlt: 'Artist paint palette, palette knife, brushes, and canvas in an outdoor studio',
  },
  {
    id: 'environments',
    index: '03',
    title: 'Exploring diverse event environments.',
    image: '/images/interest-venues.jpg',
    imageAlt: 'Grand luxury banquet hall featuring crystal chandeliers, gold chairs, and cream table linens',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'soul-india-hariharan-concert',
    index: '01',
    eventTitle: 'Soul India: Hariharan Live in Concert',
    credentialType: 'Certificate of Appreciation',
    role: 'Volunteer',
    organizer: 'Help Artist India Foundation',
    association: 'Asian Academy of Film and Television',
    venue: 'Major Dhyan Chand National Stadium, New Delhi',
    date: '30th November, 2024',
    image: '/images/cert-hariharan-concert.jpg',
    imageAlt:
      'Certificate of Appreciation presented to Bhuvi as a volunteer for Soul India: Hariharan Live in Concert at Major Dhyan Chand National Stadium, New Delhi on 30th November, 2024',
  },
];

export const HOSTED_EVENTS: HostedEventPoster[] = [
  {
    id: 'the-mini-grub',
    index: '01',
    title: 'The Mini Grub',
    role: 'Hosted & Conducted',
    presenter: 'AAFT School of Advertising, Public Relations & Events (SOAPRE)',
    date: '27th September',
    venue: 'AAFT Campus, Sector 16, Noida',
    poster: '/images/poster-mini-grub.jpg',
    posterAlt:
      'Official event poster for The Mini Grub presented by AAFT SOAPRE on 27th September at AAFT Campus, Sector 16, Noida',
    highlights: ['Live Music', 'Food Bazar', 'Mingle & Munch', 'Pass Management'],
  },
  {
    id: 'halloween-haunted-hallways',
    index: '02',
    title: 'Halloween: Haunted Hallways',
    role: 'Hosted & Conducted',
    presenter: 'AAFT School of Advertising, Public Relations & Events',
    date: 'Tuesday, 4th November · 12:00 PM – 3:00 PM',
    venue: 'Studio 1E, FC-14/15, Sector-16A, Noida Film City',
    poster: '/images/poster-halloween-haunted-hallways.jpg',
    posterAlt:
      'Official event poster for Halloween: Haunted Hallways presented by AAFT School of Advertising Public Relations & Events at Studio 1E, Noida Film City',
    highlights: ['Murder Mystery Hunt', 'Dance Performance', 'Food Stalls', 'Ramp Walk', 'DJ Night'],
  },
  {
    id: '18th-global-film-festival',
    index: '03',
    title: '18th Global Film Festival Noida',
    role: 'Hosted & Conducted',
    presenter: 'International Film & Television Club (IFTC) · ICMEI · Marwah Studios · AAFT University',
    date: '11th–13th December, 2025',
    venue: 'Marwah Studios, Film City, Noida',
    poster: '/images/poster-global-film-festival.jpg',
    posterAlt:
      'Official event poster for 18th Global Film Festival Noida from 11th to 13th December 2025 at Marwah Studios, Film City, Noida',
    highlights: [
      'Seminars & Workshops',
      'Panel Discussions',
      'Award Ceremonies',
      'Film Screenings',
      'Fashion Shows',
      'Exhibitions',
    ],
  },
];

export const CONTACT_INFO = {
  email: 'bhuviporwal@gmail.com',
  phoneDisplay: '6399100020',
  phoneHref: 'tel:6399100020',
};

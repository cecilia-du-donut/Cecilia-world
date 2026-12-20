export interface ResumeContactLink {
  id: 'location' | 'phone' | 'email' | 'linkedin';
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export interface ResumeExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  platforms?: string;
  bullets: string[];
  subBullets?: string[];
  cardTheme: 'crinkled-black' | 'cream-torn' | 'paper-white' | 'blush-torn';
}

export interface ResumeMilestoneStat {
  figure: string;
  context: string;
}

export interface ResumeSkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ResumeLanguageItem {
  language: string;
  level: string;
}

export const RESUME_PDF_PATH = '/assets/aistudio/Cecilia_Du_-_Resume_2026_990bb97b.pdf';
export const RESUME_PDF_FILENAME = 'Cecilia_Du_Resume_2026.pdf';

export const RESUME_HERO = {
  name: 'CECILIA DU',
  eyebrow: 'CURRICULUM VITAE · 2026 ARCHIVE',
  cutoutTitle: ['R', 'E', 'S', 'U', 'M', 'E'],
  positioning: [
    'BRAND & CONTENT CREATIVE',
    'CONTENT STRATEGY',
    'DIGITAL MARKETING',
  ],
  portraitSrc: '/assets/photos/barcelona-purple-dress.jpg',
  portraitAlt:
    'Black-and-white editorial portrait of Cecilia Du in Barcelona overlooking the city skyline',
  contacts: [
    {
      id: 'location',
      label: 'LOCATION',
      value: 'Barcelona, Spain',
    },
    {
      id: 'phone',
      label: 'PHONE',
      value: '+34 662 444 582',
      href: 'tel:+34662444582',
    },
    {
      id: 'email',
      label: 'EMAIL',
      value: 'Cecilia.Du.Official@gmail.com',
      href: 'mailto:Cecilia.Du.Official@gmail.com',
    },
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      value: 'linkedin.com/in/cecilia-du-9830413ab',
      href: 'https://www.linkedin.com/in/cecilia-du-9830413ab',
      external: true,
    },
  ] as ResumeContactLink[],
};

export const RESUME_PROFILE = {
  kicker: '02 · PROFILE / ABOUT ME',
  headingLead: '10+ years of experience',
  body:
    'Brand and content creative with 10+ years of experience across copywriting, brand communication, luxury retail, and digital content. Combines strategic thinking with hands-on creative execution—from developing concepts and brand stories to scripting, filming, and editing short-form video. Experience spans fashion, beauty, lifestyle, local discovery, and independent digital projects, with work across China and Barcelona.',
  marginNote: 'China ↔ Barcelona · strategy + hands-on execution',
};

export const RESUME_EXPERIENCE: ResumeExperienceItem[] = [
  {
    id: 'chanel',
    company: 'CHANEL',
    role: 'Senior Client Advisor & Brand Specialist',
    period: 'Sep 2021 – Apr 2024',
    location: 'Shenzhen, China',
    cardTheme: 'crinkled-black',
    bullets: [
      'Built and maintained long-term client relationships through highly personalized consulting, post-purchase engagement, and evocative product storytelling.',
      'Communicated brand heritage, craftsmanship, and seasonal collection details to high-net-worth clients; actively supported in-store events and major campaign launches.',
    ],
  },
  {
    id: 'burberry',
    company: 'BURBERRY',
    role: 'Client Advisor',
    period: 'Feb 2020 – Nov 2020',
    location: 'Shenzhen, China',
    cardTheme: 'cream-torn',
    bullets: [
      'Delivered personalized styling advice and premium luxury customer service while upholding brand visual presentation standards.',
      'Supported brand storytelling, client engagement, and daily retail operations.',
    ],
  },
  {
    id: 'laiqu-daoli',
    company: 'Laiqu Technology / Daoli Advertising',
    role: 'Senior Copywriter & Creative Strategist',
    period: 'Sep 2014 – Oct 2019',
    location: 'China',
    cardTheme: 'paper-white',
    bullets: [
      'Developed campaign concepts, copywriting, and integrated brand storytelling for technology and real-estate accounts across digital and print media.',
      'Collaborated closely with art directors and account leads to translate complex client business objectives into audience-centric creative campaigns.',
    ],
  },
  {
    id: 'independent-creator',
    company: 'Independent Content Creator',
    role: 'End-to-End Short-Form Video & Storytelling',
    period: '2019 – Present',
    location: 'China & Barcelona',
    platforms: 'Xiaohongshu/RED · Douyin · Bilibili · Weibo',
    cardTheme: 'blush-torn',
    bullets: [
      'Built a cross-platform audience of 140K+ followers through fashion, beauty, travel, lifestyle, and culture content.',
      'Manage end-to-end short-form video production: topic research, concept development, scripting, filming, on-camera presentation, editing, publishing, and performance review.',
      'Created a practical Barcelona rental-guide video, generating 16K+ views, 266 saves, and 183 shares.',
    ],
    subBullets: [
      '3.66M views on Douyin (Hunan dialect x Spanish content).',
      '660K views on Douyin & 504K views on Xiaohongshu for a vintage Shanghai hair-salon story.',
      '248K views on Bilibili for an in-depth beauty product review.',
    ],
  },
];

export const RESUME_MILESTONE_STATS: ResumeMilestoneStat[] = [
  { figure: '140K+', context: 'cross-platform followers' },
  { figure: '3.66M', context: 'Douyin views · Hunan dialect × Spanish' },
  { figure: '660K', context: 'Douyin views · Vintage Shanghai salon' },
  { figure: '504K', context: 'Xiaohongshu views · Vintage Shanghai salon' },
  { figure: '248K', context: 'Bilibili views · Beauty product review' },
];

export const RESUME_EDUCATION = {
  kicker: '05 · ACADEMIC ARCHIVE',
  degree: "Master's in Tourism Business Management",
  focus: 'Digital Marketing & Technology Transformation Focus',
  school: 'CETT Barcelona, School of Tourism, Hospitality and Gastronomy — University of Barcelona',
  year: '2026',
  marginNote: 'University of Barcelona · 2026',
};

export const RESUME_SKILL_GROUPS: ResumeSkillGroup[] = [
  {
    id: 'creative',
    title: 'Content & Creative Execution',
    items: [
      'Short-form Video Production',
      'Creative Direction',
      'Scriptwriting',
      'Copywriting',
      'On-Camera Presentation',
      'Visual Storytelling',
    ],
  },
  {
    id: 'strategy',
    title: 'Brand & Marketing Strategy',
    items: [
      'Brand Storytelling',
      'Content Strategy',
      'Competitor Analysis',
      'Trend Research',
      'Chinese Localisation',
      'Performance Review',
    ],
  },
  {
    id: 'tools',
    title: 'Platforms & Digital Tools',
    items: [
      'Xiaohongshu',
      'Douyin',
      'Bilibili',
      'Weibo',
      'Instagram',
      'CapCut',
      'Canva',
      'Final Cut Pro',
      'ChatGPT / Claude',
      'Vercel',
    ],
  },
];

export const RESUME_LANGUAGES: ResumeLanguageItem[] = [
  { language: 'Mandarin', level: 'Native' },
  { language: 'English', level: 'C1 / Professional' },
  { language: 'Cantonese', level: 'Fluent' },
  { language: 'Spanish', level: 'A2' },
];

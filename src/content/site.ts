export type ContactLink = {
  label: string;
  href: string;
  kind: 'email' | 'linkedin' | 'github' | 'tiktok';
};

export const profile = {
  name: 'Ahmad Najhan bin Khairman',
  shortName: 'Najhan',
  professionalTitle: 'Computer Science Student | Web Developer | Digital Product Builder',
  location: 'Malaysia',
  education: {
    institution: 'Universiti Teknologi MARA (UiTM), Cawangan Perak, Kampus Tapah',
    programme: 'Diploma in Computer Science',
    studyPeriod: 'October 2024 - August 2026',
    cgpa: '3.60',
  },
  contact: {
    email: {
      label: 'ahmadnajhan453@gmail.com',
      href: 'mailto:ahmadnajhan453@gmail.com',
      kind: 'email',
    },
    linkedIn: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ahmad-najhan-150605343',
      kind: 'linkedin',
    },
  },
  summary: [
    'Ahmad Najhan bin Khairman is a final-year Diploma in Computer Science student at UiTM Tapah. He has a foundation in programming, software development, system analysis, web development, responsive interface design, and relational database management.',
    'He is interested in creating practical digital products that combine strong technical structure, clean user interfaces, and real-world problem solving.',
  ],
  image: {
    src: '/images/najhan-profile.png',
    alt: 'Portrait of Ahmad Najhan bin Khairman',
  },
  portrait: {
    enabled: true,
    src: '/images/portrait/ahmad-najhan.jpg',
    alt: 'Portrait of Ahmad Najhan bin Khairman',
  },
} as const;

export const contactLinks: ContactLink[] = [profile.contact.email, profile.contact.linkedIn];

export const aboutPage = {
  heading: 'ABOUT ME',
  motivation:
    'I am motivated by the process of taking an idea, understanding the problem behind it, and turning it into a practical digital experience.',
  biography: [
    'Ahmad Najhan bin Khairman is a Diploma in Computer Science student at UiTM Tapah with a growing foundation in programming, web development, system analysis, responsive interface design, and relational database management.',
    'His work is shaped by a practical approach to digital product building: understand the user need, define the system flow, build a clean interface, and keep improving through testing and reflection.',
  ],
  careerDirection:
    'Najhan is working toward internship-ready web development and digital product roles where he can contribute to useful systems, learn from real teams, and strengthen his technical judgement through practice.',
  developmentInterests: [
    'Responsive web interfaces',
    'Practical student-focused products',
    'Database-backed web systems',
    'Clean interface structure',
    'Mobile application direction through Flutter',
  ],
  problemSolving:
    'His problem-solving approach starts with clarifying the real task, breaking it into smaller system flows, and choosing implementation steps that are realistic for the available time and tools.',
  teamwork:
    'In team environments, he values clear communication, shared ownership, fast feedback, and a willingness to help turn rough ideas into working project outcomes.',
} as const;

export const languages = [
  {
    name: 'Malay',
    proficiency: 'Native',
  },
  {
    name: 'English',
    proficiency: 'Professional working proficiency',
  },
] as const;

export const contactPage = {
  titleLines: ['LET\u2019S BUILD', 'SOMETHING USEFUL.'],
  text: 'Interested in an internship opportunity, project collaboration, or technology discussion?',
} as const;

export const homePage = {
  hero: {
    titleLines: ['AHMAD', 'NAJHAN'],
    subtitle: profile.professionalTitle,
    supportingCopy:
      'Building practical digital products through code, clean interfaces, and thoughtful problem-solving.',
    primaryAction: {
      label: 'View My Work',
      href: '/projects',
    },
    secondaryAction: {
      label: 'Contact Me',
      href: '/contact',
    },
  },
  identityStrip: [
    'UiTM Tapah',
    'Computer Science',
    `CGPA ${profile.education.cgpa}`,
    'DevCon 2024',
    '3rd Place Winner',
    profile.location,
  ],
  manifesto:
    'I enjoy turning ideas into digital solutions through structured code, thoughtful design, and continuous learning.',
  previewLabels: {
    manifesto: 'Manifesto',
    featuredProject: 'Featured Project',
    skills: 'Skills Preview',
    currentlyBuilding: 'Currently Building',
    experience: 'Experience Preview',
    closing: 'Contact CTA',
  },
} as const;

export const site = {
  name: profile.name,
  shortName: profile.shortName,
  description: `${profile.name} - ${profile.professionalTitle}.`,
  url: 'https://portfolio-najhan.pages.dev',
  locale: 'en_MY',
  profileImage: profile.image.src,
  ogImage: '/og/default-og.svg',
  resumePath: '/documents/resume-najhan.pdf',
  resumeFileName: 'resume-najhan.pdf',
  author: {
    name: profile.name,
    location: profile.location,
  },
} as const;

export type Profile = typeof profile;
export type SiteConfig = typeof site;

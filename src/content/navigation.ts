export type NavigationItem = {
  label: string;
  href: string;
};

export type PageContent = {
  title: string;
  eyebrow: string;
  heading: string;
  description: string;
};

export const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Skills', href: '/skills' },
  { label: 'Experience', href: '/experience' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

export const pages = {
  home: {
    title: 'Home',
    eyebrow: 'Portfolio',
    heading: 'Profile Overview',
    description:
      'Portfolio homepage for Ahmad Najhan bin Khairman, Computer Science Student, Web Developer, and Digital Product Builder.',
  },
  about: {
    title: 'About',
    eyebrow: 'About',
    heading: 'ABOUT ME',
    description:
      'Professional biography, UiTM Tapah education, career direction, development interests, problem-solving, and teamwork approach.',
  },
  projects: {
    title: 'Projects',
    eyebrow: 'Projects',
    heading: 'Verified Projects',
    description:
      'Project index featuring the DevCon 2024 Ticket Selling System and clearly labelled future project entries.',
  },
  skills: {
    title: 'Skills',
    eyebrow: 'Skills',
    heading: 'Skill Groups',
    description:
      'Self-assessed technical growth index covering frontend, backend, programming foundation, and development practice.',
  },
  experience: {
    title: 'Experience',
    eyebrow: 'Experience',
    heading: 'EXPERIENCE INDEX',
    description:
      'Education, organisation experience, and verified achievement for Ahmad Najhan bin Khairman.',
  },
  resume: {
    title: 'Resume',
    eyebrow: 'Resume',
    heading: 'RESUME DOSSIER',
    description:
      'Public resume profile with education, skills, organisation experience, featured project, achievement, and languages.',
  },
  contact: {
    title: 'Contact',
    eyebrow: 'Contact',
    heading: 'LET\u2019S BUILD SOMETHING USEFUL.',
    description: 'Public contact methods for internship, collaboration, or technology discussion.',
  },
  notFound: {
    title: '404',
    eyebrow: '404',
    heading: 'SIGNAL LOST',
    description: 'The requested route is outside the current portfolio grid.',
  },
} satisfies Record<string, PageContent>;

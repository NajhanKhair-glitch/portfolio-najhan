import { profile } from './site';

export type ExperienceItem = {
  type: 'Education' | 'Organisation Experience' | 'Achievement';
  title: string;
  organization: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    type: 'Education',
    title: profile.education.programme,
    organization: profile.education.institution,
    role: profile.education.programme,
    location: profile.location,
    period: profile.education.studyPeriod,
    summary: `Current CGPA: ${profile.education.cgpa}.`,
    highlights: [
      'Final-year student in the current programme',
      'Foundation in programming, software development, and system analysis',
      'Focus on web development, responsive interface design, and relational database management',
    ],
  },
  {
    type: 'Organisation Experience',
    title: 'Entrepreneurship Exco',
    organization: 'Badan Peer Kaunselor (PEERs), UiTM Tapah',
    role: 'Entrepreneurship Exco',
    location: profile.location,
    period: 'May 2025 - Present',
    summary:
      'Organisation involvement focused on communication, teamwork, initiative, and coordinated student activities.',
    highlights: [
      'Supports entrepreneurship-related organisation activity',
      'Practices team communication and responsibility ownership',
      'Builds confidence in planning, collaboration, and execution',
    ],
  },
  {
    type: 'Achievement',
    title: 'DevCon 2024 Hackathon',
    organization: 'DevCon 2024 Hackathon',
    role: 'Ticket Selling System',
    location: profile.location,
    period: '2024',
    summary: '3rd Place Winner for the Ticket Selling System hackathon project.',
    highlights: [
      'Built a ticket selling system with Tailwind CSS, PHP, and MySQL',
      'Delivered core ordering, calculation, submission, and storage flow',
      'Earned 3rd Place Winner recognition',
    ],
  },
];

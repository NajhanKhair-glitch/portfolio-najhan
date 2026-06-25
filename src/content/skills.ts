export type SkillLevelLabel =
  | 'Exploring'
  | 'Learning'
  | 'Working Knowledge'
  | 'Confident'
  | 'Strong Focus';

export type SkillItem = {
  name: string;
  value: number;
  evidence: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
};

export type SkillLevelRange = {
  min: number;
  max: number;
  label: SkillLevelLabel;
};

export const skillLevelRanges: SkillLevelRange[] = [
  { min: 0, max: 39, label: 'Exploring' },
  { min: 40, max: 59, label: 'Learning' },
  { min: 60, max: 74, label: 'Working Knowledge' },
  { min: 75, max: 84, label: 'Confident' },
  { min: 85, max: 100, label: 'Strong Focus' },
];

export const getSkillLevelLabel = (value: number): SkillLevelLabel => {
  const matchingRange = skillLevelRanges.find((range) => value >= range.min && value <= range.max);

  return matchingRange?.label ?? 'Exploring';
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    description: 'Interface implementation, styling systems, responsive layouts, and browser interaction.',
    skills: [
      {
        name: 'HTML & CSS',
        value: 80,
        evidence: 'Applied across coursework and the DevCon ticket selling system interface.',
      },
      {
        name: 'Tailwind CSS',
        value: 75,
        evidence: 'Used in the verified DevCon 2024 hackathon project and current portfolio build.',
      },
      {
        name: 'JavaScript',
        value: 70,
        evidence: 'Used for interface behavior, calculations, validation flow, and interactive UI work.',
      },
      {
        name: 'Responsive UI Development',
        value: 76,
        evidence: 'Practiced through responsive interface design and mobile-aware portfolio layouts.',
      },
    ],
  },
  {
    id: 'backend-and-database',
    title: 'Backend and Database',
    description: 'Data storage, server-side form flow, database interaction, and structured records.',
    skills: [
      {
        name: 'MySQL',
        value: 76,
        evidence: 'Used for customer order storage and database interaction in the ticket selling system.',
      },
      {
        name: 'PHP',
        value: 68,
        evidence: 'Used for form submission handling and backend flow in academic and hackathon work.',
      },
      {
        name: 'Database Design',
        value: 72,
        evidence: 'Practiced through relational database management and order data modelling.',
      },
      {
        name: 'Form Handling and Validation',
        value: 70,
        evidence: 'Applied in ticket ordering, submission flow, and basic data validation patterns.',
      },
    ],
  },
  {
    id: 'programming-foundation',
    title: 'Programming Foundation',
    description: 'Core programming languages, logic, object-oriented thinking, and academic foundations.',
    skills: [
      {
        name: 'Java',
        value: 66,
        evidence: 'Developed through Diploma in Computer Science programming coursework.',
      },
      {
        name: 'Python',
        value: 64,
        evidence: 'Practiced as part of programming foundations and problem-solving exercises.',
      },
      {
        name: 'C++',
        value: 60,
        evidence: 'Built through academic exposure to structured programming concepts.',
      },
      {
        name: 'Object-Oriented Programming',
        value: 68,
        evidence: 'Practiced through coursework and programming foundation exercises.',
      },
    ],
  },
  {
    id: 'development-practice',
    title: 'Development Practice',
    description: 'Project habits, communication, analysis, debugging, and collaborative execution.',
    skills: [
      {
        name: 'Debugging',
        value: 72,
        evidence: 'Applied while testing project flows, calculations, submissions, and interface behavior.',
      },
      {
        name: 'System Analysis',
        value: 70,
        evidence: 'Developed through coursework and practical planning for digital product features.',
      },
      {
        name: 'Team Collaboration',
        value: 78,
        evidence: 'Strengthened through hackathon teamwork and academic project coordination.',
      },
      {
        name: 'Communication',
        value: 80,
        evidence: 'Used in team coordination, project explanation, and internship-ready presentation.',
      },
    ],
  },
];

export const allSkills = skillCategories.flatMap((category) =>
  category.skills.map((skill) => ({
    ...skill,
    categoryId: category.id,
    categoryTitle: category.title,
    level: getSkillLevelLabel(skill.value),
  })),
);

export const homeSkillPreviewNames = ['HTML & CSS', 'Tailwind CSS', 'MySQL', 'Team Collaboration'] as const;

export const homeSkillPreview = homeSkillPreviewNames
  .map((name) => allSkills.find((skill) => skill.name === name))
  .filter((skill): skill is (typeof allSkills)[number] => Boolean(skill));

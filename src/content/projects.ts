export type ProjectStatus = 'Completed' | 'In Development' | 'Concept';

export type ProjectCategory =
  | 'Web Application / Hackathon Project'
  | 'Flutter Mobile Application'
  | 'Web Application'
  | 'Website';

export type ProjectFilter = 'Completed' | 'In Development' | 'Concept' | 'Hackathon';

export type CaseStudySection = {
  title: string;
  body: string[];
};

export type SequenceItem = {
  title: string;
  label: string;
  body: string;
  signal: string;
  meta: string;
  details: string[];
};

export type ScreenshotPlaceholder = {
  title: string;
  description: string;
};

export type CaseStudy = {
  opening: string;
  sections: CaseStudySection[];
  sequence: SequenceItem[];
  screenshots: ScreenshotPlaceholder[];
  challenges: string[];
  lessons: string[];
  collaboration: string[];
  roadmap: string[];
};

export type Project = {
  slug: string;
  title: string;
  detailTitleLines: string[];
  status: ProjectStatus;
  category: ProjectCategory;
  filters: ProjectFilter[];
  summary: string;
  stack: string[];
  recognition?: string;
  result?: string;
  scope: string[];
  notes?: string[];
  featured?: boolean;
  visualLabel: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: 'devcon-2024-ticket-selling-system',
    title: 'DevCon 2024 Hackathon - Ticket Selling System',
    detailTitleLines: ['DEVCON 2024 HACKATHON', 'TICKET SELLING SYSTEM'],
    status: 'Completed',
    category: 'Web Application / Hackathon Project',
    filters: ['Completed', 'Hackathon'],
    recognition: '3rd Place Winner',
    result: '3rd Place Winner',
    summary:
      'A 24-hour hackathon ticket selling system with ticket ordering, pricing, form submission, and database interaction.',
    stack: ['Tailwind CSS', 'PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    scope: [
      'Ticket quantity selection',
      'Event details',
      'Order summary',
      'Form submission',
      'Total price calculation',
      'Customer order storage',
      'Database interaction',
    ],
    notes: [
      'Verified as a hackathon project.',
      'No production deployment, payment gateway, seat selection, commercial customers, public launch, or revenue claims are made.',
    ],
    visualLabel: 'Hackathon interface placeholder',
    featured: true,
    caseStudy: {
      opening:
        'A compact web application built during DevCon 2024 to support event ticket ordering, summary calculation, and customer order storage under hackathon time pressure.',
      sections: [
        {
          title: 'Project Opening',
          body: [
            'The Ticket Selling System was created as a hackathon web application for DevCon 2024.',
            'The work focused on a clear event purchase flow: select ticket quantity, review event details, submit customer information, calculate total price, and store the order.',
          ],
        },
        {
          title: 'Project Context',
          body: [
            'The project was built in a competitive hackathon environment where clarity, working functionality, and fast implementation mattered.',
            'The goal was to create a practical system rather than a broad concept presentation.',
          ],
        },
        {
          title: '24-Hour Challenge',
          body: [
            'The limited timeframe required fast planning, clear task ownership, and direct implementation decisions.',
            'The team prioritized a working end-to-end flow over unnecessary features.',
          ],
        },
        {
          title: 'Problem',
          body: [
            'Manual event ticket ordering can be difficult to track when quantity, customer details, and total pricing are handled separately.',
            'The system needed to reduce friction by combining order input, calculated summary, and database storage in one flow.',
          ],
        },
        {
          title: 'Proposed Solution',
          body: [
            'The proposed solution was a lightweight ticket selling system with a focused interface and server-side order processing.',
            'It used a web form, total price calculation, and MySQL-backed storage for customer orders.',
          ],
        },
        {
          title: 'Target User',
          body: [
            'The target user was an event attendee or customer placing a simple ticket order for an event.',
            'The interface needed to communicate event details clearly and keep the order process direct.',
          ],
        },
        {
          title: 'System Flow',
          body: [
            'The user reviews event details, selects ticket quantity, checks the order summary, enters required customer information, and submits the form.',
            'The system calculates the total price and stores the customer order in the database.',
          ],
        },
        {
          title: 'Design Approach',
          body: [
            'The design approach emphasized clarity, hierarchy, and responsive layout.',
            'The order summary was treated as a decision checkpoint so users could understand the total before submission.',
          ],
        },
        {
          title: 'Tailwind Front-End Implementation',
          body: [
            'Tailwind CSS helped speed up interface construction during the hackathon.',
            'Utility classes supported spacing, layout, and responsive adjustments without slowing down the build process.',
          ],
        },
        {
          title: 'PHP Form and Calculation Logic',
          body: [
            'PHP handled form submission and total price calculation logic.',
            'The form flow connected user input with the server-side processing needed to prepare an order record.',
          ],
        },
        {
          title: 'MySQL Storage Role',
          body: [
            'MySQL stored customer order data from the submitted form.',
            'The database role was focused on order persistence and interaction, not production-scale commerce infrastructure.',
          ],
        },
        {
          title: 'Core Features',
          body: [
            'Core features included ticket quantity selection, event details, order summary, form submission, total price calculation, customer order storage, and database interaction.',
          ],
        },
        {
          title: 'Tech Stack',
          body: ['The verified stack was Tailwind CSS, PHP, MySQL, HTML, CSS, and JavaScript.'],
        },
      ],
      sequence: [
        {
          title: 'Challenge',
          label: '01',
          body: 'A 24-hour hackathon window required a focused scope and fast decisions.',
          signal: '24H',
          meta: 'Scope control',
          details: [
            'Focused ticket order flow',
            'Fast planning decisions',
            'Achievable feature set',
          ],
        },
        {
          title: 'Design',
          label: '02',
          body: 'The interface emphasized event details, order clarity, and responsive structure.',
          signal: 'UI',
          meta: 'Interface hierarchy',
          details: ['Event details first', 'Order summary checkpoint', 'Responsive structure'],
        },
        {
          title: 'Development',
          label: '03',
          body: 'The team connected front-end input with PHP processing and MySQL storage.',
          signal: 'PHP',
          meta: 'End-to-end form flow',
          details: [
            'Form submission handling',
            'Total price calculation',
            'Customer order storage',
          ],
        },
        {
          title: 'Technology',
          label: '04',
          body: 'Tailwind CSS, PHP, MySQL, HTML, CSS, and JavaScript formed the build stack.',
          signal: 'SQL',
          meta: 'Verified stack',
          details: ['Tailwind CSS interface', 'PHP processing logic', 'MySQL database interaction'],
        },
        {
          title: 'Result',
          label: '05',
          body: 'The project earned 3rd Place Winner recognition at DevCon 2024.',
          signal: '3RD',
          meta: 'Hackathon recognition',
          details: ['3rd Place Winner', 'Working project scope', 'Future roadmap identified'],
        },
      ],
      screenshots: [
        {
          title: 'Event Details Screen',
          description: 'Placeholder for the event information and ticket selection interface.',
        },
        {
          title: 'Order Summary Screen',
          description: 'Placeholder for total price and selected quantity confirmation.',
        },
        {
          title: 'Submission Flow',
          description: 'Placeholder for the customer form and database submission flow.',
        },
      ],
      challenges: [
        'Keeping the project scope achievable within a 24-hour hackathon.',
        'Balancing interface clarity with backend processing needs.',
        'Ensuring the order summary and total price calculation worked reliably.',
      ],
      lessons: [
        'A focused feature set is easier to complete under time pressure.',
        'Clear system flow helps both users and developers understand the product quickly.',
        'Database-backed projects require careful attention to form data structure.',
      ],
      collaboration: [
        'The hackathon format required team coordination and fast communication.',
        'Responsibilities were aligned around interface work, logic, and database interaction.',
      ],
      roadmap: [
        'Improve validation feedback and error states.',
        'Add clearer administrative order review screens.',
        'Refine visual hierarchy and accessibility details.',
        'Document database structure and setup instructions more thoroughly.',
      ],
    },
  },
  {
    slug: 'linguaflow',
    title: 'LinguaFlow',
    detailTitleLines: ['LINGUAFLOW'],
    status: 'In Development',
    category: 'Flutter Mobile Application',
    filters: ['In Development'],
    summary: 'Future project entry for a Flutter mobile application currently in development.',
    stack: ['Flutter'],
    scope: ['Future-project entry clearly labelled as in development'],
    visualLabel: 'Mobile application concept placeholder',
  },
  {
    slug: 'student-productivity-dashboard',
    title: 'Student Productivity Dashboard',
    detailTitleLines: ['STUDENT PRODUCTIVITY', 'DASHBOARD'],
    status: 'Concept',
    category: 'Web Application',
    filters: ['Concept'],
    summary: 'Future project concept for a student-focused productivity dashboard.',
    stack: [],
    scope: ['Future-project entry clearly labelled as concept'],
    visualLabel: 'Dashboard concept placeholder',
  },
  {
    slug: 'room-booking-system',
    title: 'Room Booking System',
    detailTitleLines: ['ROOM BOOKING', 'SYSTEM'],
    status: 'Concept',
    category: 'Website',
    filters: ['Concept'],
    summary: 'Future project concept for a room booking website.',
    stack: [],
    scope: ['Future-project entry clearly labelled as concept'],
    visualLabel: 'Website concept placeholder',
  },
];

export const projectFilters = [
  'All',
  'Completed',
  'In Development',
  'Concept',
  'Hackathon',
] as const;
export const featuredProjects = projects.filter((project) => project.featured);
export const futureProjects = projects.filter((project) => project.status !== 'Completed');

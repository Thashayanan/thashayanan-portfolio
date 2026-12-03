export type ProjectCategory =
  | 'QA Automation'
  | 'Manual Testing'
  | 'API Testing'
  | 'Web Development'
  | 'Machine Learning';

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  technologies: string[];
  description: string;
  features: string[];
  githubUrl: string;
  liveUrl: string;
  accent: string;
  icon: string;
}

export const projectFilters: ('All' | ProjectCategory)[] = [
  'All',
  'QA Automation',
  'Manual Testing',
  'API Testing',
  'Web Development',
  'Machine Learning',
];

export const projects: Project[] = [
  {
    id: 'PRJ-001',
    name: 'Defect Tracker Manual Testing',
    category: 'Manual Testing',
    technologies: [
      'Manual Testing',
      'Test Case Design',
      'Functional Testing',
      'Regression Testing',
      'Smoke Testing',
      'Sanity Testing',
      'Defect Reporting',
      'Jira',
    ],
    description:
      'A manual testing project focused on validating the core functionalities of a defect tracking web application. Designed and executed test cases, identified defects, performed regression testing, and verified application workflows to ensure software quality and reliability.',
    features: [
      'Requirement analysis',
      'Test scenario and test case preparation',
      'Login functionality testing',
      'Designation management testing',
      'Employee management testing',
      'Defect management testing',
      'Workflow functionality testing',
      'Positive and negative testing',
      'Defect identification and reporting',
      'Regression and retesting',
      'Test execution documentation',
    ],
    githubUrl: '',
    liveUrl: '',
    accent: 'from-amber-500/20 to-yellow-500/5',
    icon: 'ClipboardCheck',
  },
  {
    id: 'PRJ-002',
    name: 'Tamil Font Style Finder',
    category: 'Machine Learning',
    technologies: ['Python', 'CNN', 'Machine Learning'],
    description:
      'A system that identifies Tamil font styles using Convolutional Neural Networks trained on labelled glyph images.',
    features: [
      'Image preprocessing pipeline',
      'CNN model training and evaluation',
      'Font style classification',
      'Prediction confidence output',
    ],
    githubUrl: '',
    liveUrl: '',
    accent: 'from-emerald-500/20 to-teal-500/5',
    icon: 'BrainCircuit',
  },
  {
    id: 'PRJ-003',
    name: 'React Music Player',
    category: 'Web Development',
    technologies: ['React', 'JavaScript', 'CSS'],
    description:
      'A web-based music player with interactive playback features and a clean, responsive interface.',
    features: [
      'Play, pause and track skipping',
      'Playlist navigation',
      'Progress and volume controls',
      'Responsive layout',
    ],
    githubUrl: '',
    liveUrl: '',
    accent: 'from-sky-500/20 to-blue-500/5',
    icon: 'Music',
  },
  {
    id: 'PRJ-004',
    name: 'Personal Portfolio',
    category: 'Web Development',
    technologies: ['React', 'Vite', 'Tailwind CSS'],
    description:
      'A responsive personal portfolio showcasing technical skills, projects and QA engineering work.',
    features: [
      'Dark and light themes',
      'Interactive developer terminal',
      'Project filtering and search',
      'QA testing showcase',
    ],
    githubUrl: '',
    liveUrl: '',
    accent: 'from-orange-500/20 to-amber-500/5',
    icon: 'Layout',
  },
];

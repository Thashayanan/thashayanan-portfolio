export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  current?: boolean;
}

// Placeholder experience entries. Replace with real employment history
// before publishing — nothing below is a claim of actual employment.
export const experiences: ExperienceItem[] = [

{
  id: 'exp-001',
  role: 'QA Engineer',
  company: 'Samual Ganam IT Center',
  period: '2025 – 2026',
  location: 'Sri Lanka',
  type: 'Internship',
  responsibilities: [
    'Created and executed manual test cases for web applications.',
    'Performed functional, regression, smoke, and retesting.',
    'Identified, documented, and tracked software defects.',
    'Tested login, employee management, designation, and defect management modules.',
    'Performed API testing using Postman.',
    'Validated application data using MySQL queries.',
    'Collaborated with team members during software testing activities.',
  ],
  technologies: [
    'Manual Testing',
    'Selenium WebDriver',
    'Java',
    'TestNG',
    'Postman',
    'MySQL',
    
  ],
  achievements: [
    'Gained practical experience in software quality assurance.',
    'Improved test case design and defect reporting skills.',
    'Developed knowledge of manual and automation testing workflows.',
  ],
  current: false,
},

];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  startYear: string;
  endYear: string;
  subjects: string[];
}

// Placeholder education entry. Replace with real academic history.
export const education: EducationItem[] = [
  {
    id: 'edu-placeholder-1',
    degree: 'BSc (Hons) in Computer Science',
    institution: 'Eastern University, Sri Lanka – Trincomalee Campus',
    startYear: '2021',
    endYear: '2025',
    subjects: [
      'Software Engineering',
      'Software Quality Assurance',
      'Database Systems',
      'Machine Learning',
      'Web Technologies',
    ],
  },
];

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verifyUrl: string;
}

// Placeholder certifications. Add only genuine certifications before publishing.
export const certifications: Certification[] = [];

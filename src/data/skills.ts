export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  skills: { name: string; level: number }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming_languages',
    label: 'Programming Languages',
    icon: 'Code2',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'Python', level: 75 },
      { name: 'JavaScript', level: 80 },
      { name: 'SQL', level: 80 },
    ],
  },
  {
    id: 'manual_testing',
    label: 'Manual Testing',
    icon: 'ClipboardCheck',
    skills: [
      { name: 'Functional Testing', level: 90 },
      { name: 'Regression Testing', level: 88 },
      { name: 'Smoke Testing', level: 88 },
      { name: 'Sanity Testing', level: 85 },
      { name: 'Retesting', level: 88 },
      { name: 'Test Case Design', level: 90 },
      { name: 'Defect Reporting', level: 90 },
    ],
  },
  {
    id: 'automation_testing',
    label: 'Automation Testing',
    icon: 'Bot',
    skills: [
      { name: 'Selenium WebDriver', level: 85 },
      { name: 'TestNG', level: 82 },
      { name: 'Maven', level: 80 },
      { name: 'Page Object Model', level: 85 },
      { name: 'Extent Reports', level: 82 },
    ],
  },
  {
    id: 'api_testing',
    label: 'API Testing',
    icon: 'Network',
    skills: [
      { name: 'Postman', level: 85 },
      { name: 'REST API Testing', level: 85 },
      { name: 'HTTP Methods', level: 85 },
      { name: 'Status Code Validation', level: 85 },
      { name: 'JSON Validation', level: 82 },
    ],
  },
  {
    id: 'database_testing',
    label: 'Database Testing',
    icon: 'Database',
    skills: [
      { name: 'MySQL', level: 80 },
      { name: 'SQL Queries', level: 82 },
      { name: 'CRUD Operations', level: 82 },
      { name: 'Data Validation', level: 85 },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    icon: 'Wrench',
    skills: [
      { name: 'defect tracker', level: 85 },
      { name: 'Git', level: 82 },
      { name: 'GitHub', level: 82 },
      { name: 'GitLab', level: 78 },
      { name: 'Eclipse', level: 80 },
      { name: 'IntelliJ IDEA', level: 80 },
      { name: 'VS Code', level: 85 },
    ],
  },
  {
    id: 'development',
    label: 'Development',
    icon: 'Layout',
    skills: [
      { name: 'React', level: 78 },
      { name: 'HTML5', level: 85 },
      { name: 'CSS3', level: 82 },
      { name: 'Vite', level: 75 },
      { name: 'Tailwind CSS', level: 78 },
    ],
  },
];

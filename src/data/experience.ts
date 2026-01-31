export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  startDate: string;
  endDate: string;
  description: string;
  highlights: string[];
  technologies: string[];
  color: 'cyan' | 'magenta' | 'orange';
}

export const experiences: Experience[] = [
  {
    id: 'visio',
    company: 'VISIO SOFTWARE SOLUTIONS',
    role: 'Frontend Developer',
    duration: 'Dec 2024 - Jun 2025',
    startDate: '16-12-2024',
    endDate: '16-6-2025',
    description: 'Worked on live client projects, implementing UI components and improving user experience.',
    highlights: [
      'Worked on live production projects with real users',
      'Implemented responsive UI components using modern frameworks',
      'Fixed critical bugs and improved application performance',
      'Collaborated with senior developers to meet project deadlines',
      'Ensured code quality through reviews and testing',
    ],
    technologies: ['React', 'JavaScript', 'HTML/CSS', 'UI/UX', 'Git'],
    color: 'cyan',
  },
  {
    id: 'elite-decor',
    company: 'Elite Decor Pvt Ltd',
    role: 'Software Developer',
    duration: 'Oct 2025 - Present',
    startDate: '01-10-2025',
    endDate: 'Present',
    description: 'Full-stack development focusing on automation, data engineering, and enterprise software solutions.',
    highlights: [
      'Built Python Excel API automation tools for automated reporting',
      'Developed Amazon/Flipkart scrapers for market data analysis',
      'Created PIM module using PHP Laravel + MySQL',
      'Built Inventory Management & Forecasting system',
      'Integrated company datasets to Google BigQuery',
      'Automated data pipelines for business intelligence',
    ],
    technologies: ['Python', 'PHP', 'Laravel', 'MySQL', 'BigQuery', 'Google Cloud', 'Web Scraping'],
    color: 'magenta',
  },
];

export const profile = {
  name: 'Priyank Kavathiya',
  role: 'B.Tech IT Student | Aspiring Web Developer & Data Analyst',
  tagline: 'Building data-driven solutions that make an impact',
  summary: 'Analytical and detail-oriented Data Analyst skilled in Excel, Power BI, SQL, and Python. Passionate about building dashboards, automating reports, and delivering data-driven insights that drive business decisions.',
  location: 'India',
  contact: {
    phone: '+91 90330 56480',
    email: 'Kpriyankp007@gmail.com',
  },
};

export const skills = [
  // Analytics & BI
  { name: 'Excel', category: 'analytics', level: 90 },
  { name: 'Power BI', category: 'analytics', level: 85 },
  { name: 'SQL', category: 'analytics', level: 85 },
  { name: 'Python', category: 'analytics', level: 80 },
  { name: 'Data Visualization', category: 'analytics', level: 85 },
  
  // Web Development
  { name: 'HTML/CSS', category: 'web', level: 85 },
  { name: 'JavaScript', category: 'web', level: 75 },
  { name: 'React', category: 'web', level: 70 },
  { name: 'PHP/Laravel', category: 'web', level: 75 },
  
  // Cloud & Data Engineering
  { name: 'BigQuery', category: 'cloud', level: 75 },
  { name: 'Google Cloud', category: 'cloud', level: 70 },
  { name: 'ETL Pipelines', category: 'cloud', level: 75 },
];

export const skillCategories = [
  { id: 'analytics', name: 'Data Analytics', color: '#00d4ff' },
  { id: 'web', name: 'Web Development', color: '#ff00aa' },
  { id: 'cloud', name: 'Cloud & Data', color: '#ff8800' },
];

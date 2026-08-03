export const YOUR_NAME = 'Kurt Andrew Forrosuelo';

export const ROLES = [
  'full stack developer',
  'react & react native developer',
  'junior web developer',
];

export const NAV_LINKS = [
  { href: '#home', label: 'home' },
  { href: '#about', label: 'about' },
  { href: '#hobbies', label: 'off-duty' },
  { href: '#work', label: 'work' },
  { href: '#experience', label: 'log' },
  { href: '#skills', label: 'stack' },
  { href: '#services', label: 'services' },
  { href: '#education', label: 'education' },
  { href: '#contact', label: 'contact' },
];

export const SKILLS = [
  { title: 'frontend', items: ['React', 'Vue', 'Tailwind CSS', 'CSS / Sass', 'Bootstrap'] },
  { title: 'mobile', items: ['React Native', 'Flutter'] },
  { title: 'backend', items: ['Node.js', 'Django'] },
  { title: 'database', items: ['Firebase', 'PostgreSQL', 'Microsoft SQL Server', 'MongoDB'] },
];

export const HOBBIES = [
  { name: 'hiking', desc: 'Trading a monitor for a trailhead whenever the weather cooperates.' },
  { name: 'sports', desc: 'Active outside as much as inside — pickup games count as debugging breaks.' },
  { name: 'gaming', desc: "Competitive when it counts, chill when it doesn't. Rarely the second one." },
  { name: 'movies', desc: 'Always taking recommendations, rarely taking the credits sequence seriously.' },
];

const PROJECT_NAMES = ['one', 'two', 'three', 'four', 'five', 'six'];
export const PROJECTS = PROJECT_NAMES.map((n, i) => ({
  id: i + 1,
  name: `project_${n}`,
  href: '#',
  img: `https://picsum.photos/seed/project${i + 1}/640/400`,
}));

export const EXPERIENCE = [
  {
    hash: '#a1',
    date: 'On-the-Job Training',
    title: 'Technical Support (OJT)',
    org: '[Company Name]',
    desc: 'Handled day-to-day technical support tasks — organizing and reporting data, and running queries against internal records.',
    tags: ['Microsoft Excel', 'Microsoft SQL Server'],
  },
  {
    hash: '#a2',
    date: 'Capstone Project',
    title: 'Full Stack Developer',
    org: '[Capstone Project Name] · University of Science and Technology of Southern Philippines',
    desc: 'Built a web and mobile app as part of my capstone — map-based geolocation features and sentiment analysis on user-submitted text, from front end to backend.',
    tags: ['React.js', 'React Native', 'Tailwind CSS', 'Node.js', 'Firebase', 'Maps API', 'Geolocation', 'VADER Sentiment Analysis'],
  },
];

export const SERVICES = [
  { title: 'Web Application Development', desc: 'End-to-end web apps — responsive, fast, and built to last past launch day.' },
  { title: 'API & Backend Development', desc: "Secure, well-structured REST APIs and services that don't fall over." },
  { title: 'Database Design & Integration', desc: 'Schemas that make sense six months from now, not just today.' },
  { title: 'Bug Fixing & Maintenance', desc: 'Debugging, refactoring and performance work on existing apps.' },
  { title: 'Deployment & DevOps', desc: 'CI/CD, containerization, and hosting set up so releases stop being scary.' },
  { title: 'Consultation', desc: 'A second opinion before you build, or a plan for the thing you already started.' },
];

export const EDUCATION = [
  { title: 'BS Information Technology', org: 'University of Science and Technology of Southern Philippines — CDO', year: 'Recent Graduate' },
];

export const ACHIEVEMENTS = [
  { title: 'Certification Name', org: 'Issuing Organization', year: 'Year' },
  { title: 'Certification Name', org: 'Issuing Organization', year: 'Year' },
];

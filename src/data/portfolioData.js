// Centralized content for the entire site.
// Edit this file to update copy without touching component logic.

export const personal = {
  name: 'Ujwal Abhishek',
  title: 'Software Engineer',
  roles: ['Full Stack Web Developer', 'UI/UX Enthusiast', 'Android Developer'],
  location: 'Mangalore, Karnataka, India',
  email: 'ujwalabhi7@gmail.com',
  phone: '+91 8105463707',
  github: 'https://github.com/ujwal-abhi',
  linkedin: 'https://linkedin.com/in/ujwal-abhishek-21uv28/',
  portrait: '/portrait.webp',
  tagline:
    'I build interfaces that feel considered — where the code holds up and the pixels earn their place.',
  intro:
    'Software engineer and full stack web developer who moves comfortably between design and implementation. I care about the small decisions: spacing, timing, the way a screen responds to a hand.'
}

export const about = {
  heading: 'About',
  paragraphs: [
    'I\u2019m a full stack web developer and Computer Science and Design graduate from Srinivas Institute of Technology, Mangalore. I build web applications end to end \u2014 React and TypeScript on the front, Node, Express, PostgreSQL and Prisma behind them \u2014 and I like owning the whole path from the first sketch to a deployed product.',
    'My most complete project, CareerPilot, is a job-search platform with a layered REST API, JWT auth in HTTP-only cookies, rate limiting and CSRF protection, backed by 530+ automated tests. I care about the parts users never see: clean API design, secure authentication, test coverage and keeping the client bundle small.',
    'A design background shapes how I work on the interface itself \u2014 consistent spacing, considered motion, accessible contrast and layouts that hold up on every screen size. Alongside the web, I\u2019ve built native Android apps with Kotlin and Jetpack Compose, which keeps my thinking grounded in how real people use software.'
  ],
  facts: [
    { label: 'Based in', value: 'Mangalore, India' },
    { label: 'Education', value: 'B.E. Computer Science & Design' },
    { label: 'Focus', value: 'Full Stack Web + Android + UI/UX' }
  ]
}

export const education = {
  degree: 'Bachelor of Engineering (B.E.)',
  field: 'Computer Science and Design',
  institution: 'Srinivas Institute of Technology',
  location: 'Mangalore, Karnataka, India',
  status: 'Graduated'
}

export const skills = [
  {
    category: 'Programming',
    items: [
      { name: 'Java', level: 80 },
      { name: 'Kotlin', level: 85 },
      { name: 'JavaScript', level: 88 },
      { name: 'Python', level: 75 },
      { name: 'C++', level: 65 },
      { name: 'SQL', level: 78 }
    ]
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 88 },
      { name: 'HTML5 & CSS3', level: 92 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Jetpack Compose', level: 82 }
    ]
  },
  {
    category: 'Backend & Data',
    items: [
      { name: 'Node.js / Express', level: 75 },
      { name: 'REST APIs', level: 82 },
      { name: 'Firebase', level: 85 },
      { name: 'MongoDB', level: 72 }
    ]
  },
  {
    category: 'Design & Tools',
    items: [
      { name: 'Figma', level: 85 },
      { name: 'Material Design', level: 80 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'Android Studio', level: 82 }
    ]
  }
]

export const projects = [
  {
    id: 'careerpilot',
    name: 'CareerPilot',
    logo: '/projects/careerpilot.webp',
    description:
      'A full-stack job-search management platform: a Kanban application tracker, resume PDF parsing, rule-based resume-to-job matching, interview prep behind a swappable provider interface, and an analytics dashboard.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    features: [
      'Layered REST API with JWT auth in HTTP-only cookies, bcrypt, rate limiting and CSRF checks',
      '530+ automated tests, ~91% server coverage',
      'Deployed on Render with Neon PostgreSQL',
      'Client bundle cut from 715 kB to 268 kB via code splitting'
    ],
    github: 'https://github.com/ujwal-abhi/Career-Pilot',
    demo: 'https://career-pilot-3ies.onrender.com/'
  },
  {
    id: 'grama-sethu',
    name: 'Grama-Sethu',
    logo: '/projects/grama-sethu.webp',
    description:
      'A real-time rural flood and bridge safety application. Users monitor bridge conditions, receive live flood alerts, and report incidents through an interactive map, with an AI assistant layered on top for guidance.',
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Google Maps API', 'Gemini AI'],
    features: [
      'Real-time bridge monitoring',
      'Live flood alerts',
      'Interactive Google Maps',
      'Community incident reporting',
      'AI-powered assistant using Gemini'
    ],
    github: 'https://github.com/ujwal-abhi',
    demo: null
  },
  {
    id: 'food-guard-scan',
    name: 'Food Guard Scan',
    logo: '/projects/food-guard-scan.webp',
    description:
      'A web app that reads food ingredient labels with OCR and flags potentially harmful ingredients using NLP, turning a dense label into a quick safety read.',
    tech: ['Python', 'OCR', 'NLP', 'JavaScript'],
    features: [
      'OCR-based label scanning',
      'NLP ingredient analysis',
      'Clean, fast safety insights'
    ],
    github: 'https://github.com/ujwal-abhi',
    demo: null
  }
]

export const experience = [
  {
    id: 'mindmatrix',
    role: 'Android App Development Intern',
    org: 'MindMatrix.io',
    period: 'Internship',
    points: [
      'Worked on Android app development using generative AI with Kotlin and Jetpack Compose.',
      'Integrated Firebase, REST APIs, and Gemini AI into production-bound features.',
      'Built Grama-Sethu, a real-time rural flood and bridge safety application, from concept to working app.'
    ]
  },
  {
    id: 'education-item',
    role: education.degree,
    org: `${education.field} \u2014 ${education.institution}`,
    period: education.status,
    points: [
      'Completed coursework spanning software engineering fundamentals and design practice.',
      'Built independent projects combining frontend engineering with UI/UX design.'
    ]
  }
]

export const certifications = [
  { name: 'The Complete Full-Stack Web Development Bootcamp', issuer: 'Udemy' },
  { name: 'Figma for UX Design', issuer: 'LinkedIn Learning' },
  { name: 'NoSQL \u2014 MongoDB', issuer: 'IBM Developer Skills Network' }
]

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
]

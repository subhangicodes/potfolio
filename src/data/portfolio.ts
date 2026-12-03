export interface SkillCategory {
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  responsibilities: string[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  technologies: string[];
  overview: string;
  contributions: string[];
  engineeringFocus: string;
  featured?: boolean;
}

export interface EngineeringHighlight {
  title: string;
  description: string;
}

export const profile = {
  name: "Subhangi Burnwal",
  title: "Associate Full Stack Developer",
  tagline: "React.js • Next.js • Node.js • MongoDB",
  location: "Bengaluru, India",
  email: "subhangiburnwal@gmail.com",
  phone: "+91 7864035870",
  github: "https://github.com/subhangicodes",
  linkedin: "", // Add your LinkedIn profile URL
  hero: {
    headline: "Building Digital Experiences. Engineering Real Solutions.",
    subheadline:
      "I'm Subhangi Burnwal, an Associate Full Stack Developer who enjoys turning ideas into responsive, reliable, and user-friendly web applications.",
    description:
      "I work across frontend and backend development, building interfaces, integrating APIs, managing application data, and improving real-world product workflows using modern JavaScript technologies.",
    highlights: [
      "Full Stack Development",
      "React.js & Next.js",
      "Node.js & Express.js",
      "MongoDB & REST API Integration",
    ],
  },
  about: {
    headline: "A Developer Focused on Building Useful, Thoughtful Products",
    paragraphs: [
      "I'm a BCA graduate and Associate Full Stack Developer at Liquidlab Infosystems. I enjoy working on products where frontend experience and backend functionality come together to solve practical problems.",
      "My experience includes developing responsive interfaces, integrating REST APIs, implementing application workflows, working with databases, and improving existing features. I've contributed to projects involving employee management, attendance, leave and payroll workflows, learning platforms, corporate websites, and AI product interfaces.",
      "I like understanding how a feature works from end to end: what the user needs, how the interface should behave, how the API should support it, and how the data should be stored and managed.",
      "I'm continuously improving my skills in JavaScript, React, backend development, problem-solving, and software engineering fundamentals.",
    ],
  },
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    graduated: "2025",
  },
  contact: {
    headline: "Have a project or opportunity in mind?",
    description:
      "I'm interested in connecting with teams working on meaningful web products and opportunities where I can contribute, learn, and grow as a Full Stack Developer.",
  },
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    description: "Building responsive, accessible, and interactive user interfaces.",
    items: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Redux Toolkit",
      "Responsive Web Design",
      "GSAP",
      "Framer Motion",
    ],
  },
  {
    title: "Backend Development",
    description: "Designing APIs, business logic, and role-based workflows.",
    items: [
      "Node.js",
      "Express.js",
      "REST API Development and Integration",
      "Authentication and Authorization",
      "Role-Based Access Control",
    ],
  },
  {
    title: "Database",
    description: "Modeling, querying, and managing application data.",
    items: ["MongoDB", "Mongoose", "SQL"],
  },
  {
    title: "Tools & Platforms",
    description: "Version control, deployment, and API testing.",
    items: ["Git", "GitHub", "AWS EC2", "Nginx", "Postman", "npm"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Associate Full Stack Developer",
    company: "Liquidlab Infosystems",
    location: "Bengaluru, India",
    period: "January 2026 – Present",
    summary:
      "Working on web applications and SaaS products across frontend and backend development.",
    responsibilities: [
      "Developing and maintaining responsive web application interfaces using React.js and modern frontend technologies.",
      "Building and integrating backend APIs using Node.js and Express.js.",
      "Working with MongoDB and Mongoose for application data and database operations.",
      "Contributing to EAMS SaaS workflows, including employee management, attendance, leave management, payroll, and reporting.",
      "Implementing and refining role-based access and workflows for different application roles, including Admin and Super Admin.",
      "Improving application responsiveness, usability, and consistency across screens.",
      "Debugging issues, integrating APIs, and maintaining existing product functionality.",
      "Working with deployment-related technologies and environments, including AWS EC2 and Nginx.",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "eams",
    title: "EAMS — Employee Attendance & Management System",
    subtitle: "Unified SaaS platform for workforce operations",
    category: "SaaS / Full Stack Web Application",
    role: "Full Stack Developer",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],
    overview:
      "EAMS is an employee management and attendance platform designed to support day-to-day workforce operations. It brings employee-related workflows such as attendance, leave, payroll, and reporting into a unified application.",
    contributions: [
      "Worked on employee onboarding and employee management workflows.",
      "Developed and integrated attendance-related features, including login, logout, attendance history, and calendar views.",
      "Contributed to Work From Home and leave-management workflows.",
      "Worked on leave scheduling and automated leave-related processes.",
      "Contributed to payroll and payrun workflows, including payrun generation, publishing, employee selection, and Excel export functionality.",
      "Implemented attendance reporting and analytics for working hours, overtime, and less-hours calculations.",
      "Worked on week-off management and attendance-related reporting.",
      "Contributed to role-based access and Admin/Super Admin workflows.",
      "Improved UI responsiveness and usability across the application.",
    ],
    engineeringFocus:
      "This project involved connecting user-facing workflows with backend APIs and database operations. It provided practical experience in building business application features, handling role-based workflows, and working across frontend and backend layers.",
    featured: true,
  },
  {
    slug: "rag-ai-platform",
    title: "RAG AI Platform — Product Interface",
    subtitle: "Conversational AI product experience",
    category: "AI Product / Frontend Development",
    role: "Frontend / UI Developer",
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Responsive UI"],
    overview:
      "A web interface for a Retrieval-Augmented Generation (RAG) product. The product experience is designed to help users interact with an AI-powered platform through a clear and approachable interface.",
    contributions: [
      "Worked on the product page UI structure and visual presentation.",
      "Contributed to the chatbot interface and related user-facing design.",
      "Focused on making the interface clear, modern, and easy to understand.",
      "Worked on layout, visual hierarchy, and responsive presentation.",
    ],
    engineeringFocus:
      "My contribution to this project is focused on the frontend/UI layer. I have not represented backend RAG implementation, retrieval pipelines, embeddings, vector databases, or LLM orchestration as my work.",
    featured: true,
  },
  {
    slug: "plp",
    title: "PLP — Learning Platform",
    subtitle: "Course designer, library, and interactive learning UI",
    category: "Learning / Web Application",
    role: "Frontend Development",
    technologies: ["React.js", "JavaScript", "CSS3", "Responsive Design"],
    overview:
      "A learning platform interface with course-related and user-facing sections that support the learning experience.",
    contributions: [
      "Worked on the Course Designer interface.",
      "Contributed to the My Library section.",
      "Worked on dashboard-related UI.",
      "Contributed to quiz-page interface development.",
      "Worked on user login/profile-related screens and video-learning/library interfaces.",
    ],
    engineeringFocus:
      "Focused on building and refining learning-related interfaces and organizing user-facing product workflows.",
    featured: true,
  },
  {
    slug: "liquidlab-corporate",
    title: "Liquidlab Corporate Website",
    subtitle: "Modern corporate web experience with scroll animations",
    category: "Corporate Website",
    role: "Frontend Development",
    technologies: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "GSAP"],
    overview:
      "A corporate website presenting Liquidlab Infosystems, its services, solutions, and company information through a modern web experience.",
    contributions: [
      "Worked on website sections including Home, About, Services, Solutions, Blog, and Contact.",
      "Contributed to responsive page layouts and reusable UI sections.",
      "Worked on animated hero-section concepts and visual interactions.",
      "Used GSAP/ScrollTrigger for scroll-based animation work where applicable.",
      "Contributed to technology-logo marquee and other visual presentation elements.",
    ],
    engineeringFocus:
      "Focused on responsive design, visual storytelling, reusable frontend sections, and interactive website experiences.",
    featured: true,
  },
  {
    slug: "parko",
    title: "Parko — Web & Admin Application",
    subtitle: "Admin dashboard and web application maintenance",
    category: "Web Application",
    role: "Development Contributions",
    technologies: ["React.js", "JavaScript", "Database Tools"],
    overview:
      "Worked with the Parko web and admin application codebases, including the Parko admin React project and website repository.",
    contributions: [
      "Worked with the Parko admin React application and website codebase.",
      "Contributed to project development and maintenance activities.",
      "Worked with the project's local development environment and database setup.",
      "Gained practical experience with database backup and restoration workflows while working with the project environment.",
    ],
    engineeringFocus:
      "This entry intentionally describes confirmed project exposure without assigning unverified product features or claiming ownership of specific modules.",
    featured: false,
  },
  {
    slug: "protm",
    title: "Protm — Web Application",
    subtitle: "Next.js & GraphQL frontend ecosystem",
    category: "Web Application",
    role: "Development / Codebase Contributions",
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "Firebase",
      "Apollo Client",
      "GraphQL",
      "Redux",
      "Axios",
      "Sass",
      "Bootstrap",
      "Ant Design",
    ],
    overview:
      "Worked with the Protm web application codebase and its frontend development environment.",
    contributions: [
      "Worked with the existing Next.js and React-based project structure.",
      "Set up and worked with project dependencies and the local development environment.",
      "Worked within a frontend ecosystem that included state management, API/data integration libraries, UI frameworks, and styling tools.",
    ],
    engineeringFocus:
      "This entry reflects the technologies and codebase exposure identified during project work.",
    featured: false,
  },
];

export const engineeringHighlights: EngineeringHighlight[] = [
  {
    title: "Full Stack Feature Development",
    description:
      "Experience contributing to complete product workflows by connecting frontend interfaces, backend APIs, and database operations.",
  },
  {
    title: "SaaS Application Workflows",
    description:
      "Practical experience with employee-management workflows, role-based access, attendance, leave, payroll, and reporting features.",
  },
  {
    title: "Responsive UI Development",
    description:
      "Building and refining interfaces to provide consistent experiences across desktop, tablet, and mobile screen sizes.",
  },
  {
    title: "API Integration",
    description:
      "Working with REST APIs to connect frontend components with backend services and application data.",
  },
  {
    title: "Database Operations",
    description:
      "Using MongoDB and Mongoose for application data handling, and working with SQL fundamentals and database environments.",
  },
  {
    title: "Debugging & Maintenance",
    description:
      "Troubleshooting frontend/backend issues, resolving integration problems, and maintaining existing application functionality.",
  },
];

export interface Experience {
  title: string;
  company: string;
  period: string;
  location?: string;
  description: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const profile = {
  name: "Jaime Arriola",
  title: "Senior Full-Stack & AI Engineer",
  location: "San Salvador, El Salvador",
  workMode: "Remote, UTC-6 (overlaps US Central)",
  phone: "+503 72371252",
  email: "arriola.dev@outlook.com",
  linkedin: "https://www.linkedin.com/in/jarriola-dev/",
  github: "https://github.com/ing-arriola",
  resumeUrl:
    "https://docs.google.com/document/d/1AX8YQipVsqjfx-GTTIwwNrRKzRqvzcJ4JU6pbuEWpJA/edit?usp=sharing",
  summary:
    "Senior Full-Stack & AI Engineer with 6+ years of experience building web and mobile products, working remotely with US-based companies. Ships production RAG pipelines and LLM features (OpenAI Realtime API, LangChain, pgvector) alongside React/Next.js and React Native front ends and Node.js/NestJS and Python/Django backends. Leads small teams, works directly with founders, and brings a technical teaching background in AI and software development.",
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "GraphQL", "HTML5", "CSS3", "Sass"],
  },
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Redux",
      "Zustand",
      "React Query",
      "Context API",
      "Apollo Client",
      "Ant Design",
      "Material UI",
      "Styled Components",
      "Storybook",
    ],
  },
  {
    category: "Mobile",
    items: [
      "React Native",
      "Expo",
      "React Navigation",
      "iOS/Android",
      "Xcode",
      "Android Studio",
      "TestFlight",
      "App Store / Google Play",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Django / Django REST Framework",
      "REST APIs",
      "WebSockets",
      "BullMQ",
      "Auth0",
    ],
  },
  {
    category: "Databases",
    items: ["PostgreSQL (pgvector)", "MySQL", "MongoDB", "Firebase"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (S3, EC2, IAM)", "Docker", "CI/CD", "Git", "GitHub", "GitLab", "Bitbucket"],
  },
  {
    category: "AI / LLM",
    items: [
      "OpenAI API (incl. Realtime API)",
      "LangChain",
      "LangGraph",
      "RAG",
      "embeddings (Sentence-Transformers)",
      "vector databases (pgvector, Pinecone, Supabase)",
      "prompt engineering",
      "MCP (Model Context Protocol)",
      "n8n",
      "Generative AI",
    ],
  },
  {
    category: "AI Dev Tools",
    items: ["Cursor", "Claude Code", "Claude CLI", "Spec-Driven Development"],
  },
  {
    category: "Testing",
    items: ["Jest", "React Testing Library", "Cypress", "end-to-end testing"],
  },
  {
    category: "Tools & Methodologies",
    items: ["Jira", "Scrum", "Agile", "Figma", "UI/UX"],
  },
];

export const experiences: Experience[] = [
  {
    title: "Senior Full-Stack & AI Engineer",
    company: "Sapphire Labs",
    period: "March 2026 – Present",
    location: "US-based company",
    description: [
      "Architect and implement a production RAG pipeline from scratch with LangChain, Python, and PostgreSQL (pgvector): asynchronous ingestion of PDF, DOCX, and TXT files via AWS S3, BullMQ, and worker threads, text chunking, parallel batch embedding generation with Sentence-Transformers, and cosine/L2 similarity retrieval, achieving ~400 ms retrieval latency.",
      "Build and ship a voice-based chat application on the OpenAI Realtime API.",
      "Architect and manage AWS infrastructure, including environment configuration, S3 storage, and automation for CI/CD and monitoring; maintain security and compliance through IAM policies and security group configurations.",
      "Work directly with company founders and stakeholders to define technical specifications, and lead a small team of 3 developers across the full software development lifecycle, from architecture to production.",
      "Use AI-driven agentic workflows in Cursor and Claude Code with Spec-Driven Development to turn founder requirements into modular production features and cross-platform API integrations.",
      "Develop and optimize NestJS and TypeScript backend services with strong unit-test coverage and PostgreSQL, and build responsive Next.js, Tailwind CSS, and TypeScript front-end features.",
    ],
  },
  {
    title: "AI Coach",
    company: "Kodigo",
    period: "April 2026 – Present",
    location: "Part-time",
    description: [
      "Design and deliver technical instruction on generative AI applications, focused on prompt engineering and prompting techniques.",
      "Teach students to build Retrieval-Augmented Generation (RAG) pipelines that ground LLMs in custom data.",
      "Guide hands-on, project-based challenges where students build automated workflows with n8n and apply AI to real business logic.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Rhumbix",
    period: "October 2025 – March 2026",
    location: "US-based company",
    description: [
      "Developed responsive, cross-platform iOS and Android app features with React Native and TypeScript, and refactored existing features.",
      "Built and maintained scalable RESTful APIs with Python and Django to support new features and third-party service integrations.",
      "Established an AI-assisted development workflow: authored 15+ reusable prompts for Claude CLI and Cursor, speeding up frontend and backend feature delivery by up to 5x while keeping results accurate.",
      "Wrote unit tests for all new backend and frontend features, maintaining ~95% unit test coverage.",
      "Containerized development environments with Docker for consistency across Python (Django) and React services.",
    ],
  },
  {
    title: "Frontend Developer (React/React Native)",
    company: "DESIGNLI",
    period: "January 2024 – July 2025",
    location: "US-based company",
    description: [
      "Architected and developed complex React Native mobile applications with TypeScript and Expo, building 30+ mobile app screens and deploying to TestFlight, the Apple App Store, and Google Play.",
      "Integrated native and third-party functionality, including Google Maps, Stripe payments, Auth0, image cropping, and Firebase push notifications.",
      "Managed web and mobile application state with Zustand and React Query, including derived data and asynchronous API calls.",
      "Built 2 web applications with React 18, Vite, React Router, Hooks, Context API, and established design patterns.",
      "Developed 50+ pixel-perfect React and React Native UI components with Styled Components, Tailwind CSS, and Material UI (MUI).",
      "Presented bi-weekly client demos for more than a year, gathered feedback, and advised clients on feasible technical solutions.",
    ],
  },
  {
    title: "Software Developer (React/Next.js)",
    company: "Believe Solutions",
    period: "November 2022 – August 2023",
    description: [
      "Fixed 20+ bugs in an existing product and delivered new features with Next.js, React, and TypeScript.",
      "Built and maintained RESTful APIs with Python/Django and Node.js, and integrated web apps with the Python backend using Axios, Redux, Redux Thunk, and React Query.",
      "Developed UI components and screens with Tailwind CSS, Ant Design, Material UI (MUI), and Sass.",
      "Participated in code and design reviews, mentored peers, and worked in Scrum.",
    ],
  },
  {
    title: "Frontend Instructor",
    company: "DEV.F",
    period: "April 2022 – December 2022",
    location: "Part-time, company based in Mexico",
    description: [
      "Planned and taught 3 classes per week on software development with Node.js, Python, Django, HTML, CSS, JavaScript, and React.",
      "Guided students through challenges so they could apply what they learned.",
    ],
  },
  {
    title: "Frontend Developer (React/React Native)",
    company: "RAVN",
    period: "June 2022 – October 2022",
    location: "US-based company",
    description: [
      "Built 40+ UI components and screens with React and TypeScript; overrode Ant Design styles with Styled Components for custom components.",
      "Tested components with Jest and React Testing Library, and end-to-end flows with Cypress.",
      "Integrated web applications with the backend using Apollo Client and GraphQL.",
    ],
  },
  {
    title: "React & React Native Developer",
    company: "Novatech",
    period: "May 2021 – May 2022",
    location: "Remote",
    description: [
      "Delivered 4 software projects for clients in El Salvador, the United States, and Canada using Agile methodologies.",
      "Developed iOS and Android apps with React Native and TypeScript, exposing native functionality including SDK integrations for facial recognition and document scanning.",
      "Built scalable Node.js API endpoints with MongoDB, using AWS EC2 for hosting and S3 for storage.",
      "Developed and modernized React UI components (class-based and Hooks) with Bootstrap, Tailwind CSS, and MUI; managed state with Redux, Redux Thunk, and React Query; wrote unit tests with Jest and React Testing Library.",
    ],
  },
  {
    title: "Frontend Engineer",
    company: "Hugo Technologies",
    period: "December 2020 – April 2021",
    location: "Remote",
    description: [
      "Built a React web application from scratch from Figma designs to improve a business process used in several countries.",
      "Refactored a Flutter application, improving code quality and maintainability and reducing ramp-up time for new developers.",
      "Developed and documented components in Storybook, integrated web applications with a GraphQL API, and contributed to user stories and acceptance criteria.",
    ],
  },
];

import { docsChat, northstar, redJovenes, ritual } from "@/assets/projects";

export interface Project {
  id: number;
  name: string;
  description: string;
  techs: string[];
  link: string;
  repository: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "Docs Chat — RAG Assistant",
    description:
      "Chat with your documents: upload PDFs and get streamed answers with citations back to the source passages. Embeddings run locally as ONNX models with fastembed.",
    techs: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "LangChain",
      "Groq",
      "pgvector",
      "Neon",
      "Render",
    ],
    link: "https://docs-chat-rag.netlify.app",
    repository: "https://github.com/ing-arriola/docs-chat-rag",
    image: docsChat,
  },
  {
    id: 2,
    name: "Northstar",
    description:
      "Multi-tenant SaaS analytics for a subscription business. The Helio demo workspace shows MRR, customers, tickets, and activity, with optional GitHub sign-in.",
    techs: [
      "Next.js",
      "TypeScript",
      "Auth.js",
      "Drizzle",
      "Neon",
      "Netlify",
      "GitHub Actions",
    ],
    link: "https://northstar-saas.netlify.app",
    repository: "https://github.com/ing-arriola/saas-dashboard",
    image: northstar,
  },
  {
    id: 3,
    name: "Ritual",
    description:
      "Minimalist habit tracker for iOS, Android, and the web. Keep streaks and stats, or open a one-tap demo.",
    techs: [
      "Expo",
      "React Native",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Neon",
      "Render",
    ],
    link: "https://habit-tracker-jarriola.netlify.app",
    repository: "https://github.com/ing-arriola/habit-tracker-mobile",
    image: ritual,
  },
  {
    id: 4,
    name: "ONG Website",
    description:
      "React Front End App with a Contentful backend which was made for free to help the NGO Red de Jóvenes del Futuro",
    techs: ["React", "Gatsby", "Contentful", "GraphQL"],
    link: "https://rdjfuturo.netlify.app/",
    repository: "https://github.com/ing-arriola/gatsbyOng",
    image: redJovenes,
  },
];

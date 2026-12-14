import { docsChat, redJovenes } from "@/assets/projects";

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
    name: "ONG Website",
    description:
      "React Front End App with a Contentful backend which was made for free to help the NGO Red de Jóvenes del Futuro",
    techs: ["React", "Gatsby", "Contentful", "GraphQL"],
    link: "https://rdjfuturo.netlify.app/",
    repository: "https://github.com/ing-arriola/gatsbyOng",
    image: redJovenes,
  },
];

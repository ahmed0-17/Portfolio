import {
  FaReact,
  FaHtml5,
  FaDatabase,
  FaGithub,
  FaPython,
  FaRobot,
  FaBrain,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiVite,
  SiFastapi,
  SiPostgresql,
  SiPydantic,
  SiVercel,
  SiSqlalchemy,
  SiPytest,
  SiRedux,
} from "react-icons/si";
import { TbDatabaseImport } from "react-icons/tb";
import { IoLogoCss3 } from "react-icons/io";

export const skills = [
  // Backend & Databases
  { name: "Python", icon: FaPython, category: "Backend & Databases" },
  { name: "FastAPI", icon: SiFastapi, category: "Backend & Databases" },
  { name: "PostgreSQL", icon: SiPostgresql, category: "Backend & Databases" },
  { name: "SQLAlchemy", icon: SiSqlalchemy, category: "Backend & Databases" },
  { name: "Alembic", icon: TbDatabaseImport, category: "Backend & Databases" },
  { name: "Pydantic", icon: SiPydantic, category: "Backend & Databases" },
  { name: "Pytest", icon: SiPytest, category: "Backend & Databases" },
  { name: "MySQL", icon: FaDatabase, category: "Backend & Databases" },

  // AI & LLM Engineering
  { name: "LLM APIs", icon: FaRobot, category: "AI & LLM Engineering" },
  { name: "Prompt Engineering", icon: FaBrain, category: "AI & LLM Engineering" },

  // Frontend
  { name: "React", icon: FaReact, category: "Frontend" },
  { name: "JavaScript", icon: SiJavascript, category: "Frontend" },
  { name: "Redux Toolkit", icon: SiRedux, category: "Frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, category: "Frontend" },
  { name: "HTML5", icon: FaHtml5, category: "Frontend" },
  { name: "CSS3", icon: IoLogoCss3, category: "Frontend" },

  // Tools & Deployment
  { name: "Git", icon: FaGitAlt, category: "Tools & Deployment" },
  { name: "GitHub", icon: FaGithub, category: "Tools & Deployment" },
  { name: "Vercel", icon: SiVercel, category: "Tools & Deployment" },
  { name: "Vite", icon: SiVite, category: "Tools & Deployment" },
];

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface TechStackItem {
  name: string;
  slug: string;
  color?: string;
}

export const techStack: TechStackItem[] = [
  // Languages
  { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  { name: "TypeScript", slug: "typescript", color: "3178C6" },
  { name: "Python", slug: "python", color: "3776AB" },
  { name: "C++", slug: "cplusplus", color: "00599C" },

  // Frontend
  { name: "React", slug: "react", color: "61DAFB" },
  { name: "Next.js", slug: "nextdotjs", color: "FFFFFF" },
  { name: "Tailwind CSS", slug: "tailwindcss", color: "06B6D4" },

  // Backend
  { name: "Node.js", slug: "nodedotjs", color: "5FA04E" },
  { name: "Express.js", slug: "express", color: "FFFFFF" },
  { name: "FastAPI", slug: "fastapi", color: "009688" },
  { name: "JWT", slug: "jsonwebtokens", color: "FFFFFF" },

  // Databases
  { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
  { name: "MongoDB", slug: "mongodb", color: "47A248" },
  { name: "Mongoose", slug: "mongoose", color: "880000" },

  // Tools & Platforms
  { name: "Git", slug: "git", color: "F05032" },
  { name: "GitHub", slug: "github", color: "FFFFFF" },
  { name: "Vercel", slug: "vercel", color: "FFFFFF" },
  { name: "Supabase", slug: "supabase", color: "3FCF8E" },
  { name: "Postman", slug: "postman", color: "FF6C37" },
  { name: "Cloudinary", slug: "cloudinary", color: "3448C5" },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C++"],
  },
  {
    category: "Frontend Development",
    items: ["React", "Next.js", "Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Backend Development",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT Auth"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB Atlas", "Mongoose"],
  },
  {
    category: "AI / ML",
    items: ["LLM Integration", "RAG", "AI Agents", "Prompt Engineering", "NLP", "YOLOv8"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "Vercel", "Supabase", "Postman", "Cloudinary"],
  },
];

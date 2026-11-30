export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  logo?: string;
  website?: string;
  highlights: string[];
  techStack: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "Central Lens",
    role: "Software Engineer",
    period: "August 2026 — October 2026",
    location: "Remote",
    logo: "https://res.cloudinary.com/idhgjmqi/image/upload/v1791466854/central-lens/rxgihqgodtpgkeh1ah7g.png",
    website: "https://www.centrallens.live",
    highlights: [
      "Delivered a *client news and video platform*  end to end in about **2 months**, covering **requirements, design, development, deployment, and handover**, using **Next.js (React), Tailwind CSS, MongoDB Atlas, and JWT authentication**.",
      "Built a **public news portal** with **homepage feed, category and article pages, search, Video Shows section, and vertical Shorts feed**, featuring a **responsive custom theme** matching the client's brand.",
      "Developed a custom **Admin CMS** with a **rich-text article editor, Cloudinary image upload and optimization, category management**, and a **draft/publish workflow** for editors.",
      "Implemented **SEO (server-side rendering, meta tags, sitemap)**, **newsletter subscription**, and a **full-stack Next.js architecture (API Routes/Server Actions)** with a single deployment, reducing hosting complexity.",
      "Authored a **Project Initiation Document** and a **Client Handover Guide** covering **editor training, security, and maintenance**; successfully deployed the platform on **Vercel**."
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Redis", "Tailwind CSS", "JWT", "Cloudinary", "Vercel", "Git"],
  },
];

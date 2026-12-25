export type ProjectStatus = "Completed" | "Under Development";

export interface Project {
  title: string;
  slug: string;
  category?: string;
  status?: ProjectStatus;
  statusColor?: "amber" | "emerald";
  image?: string;
  hoverImage?: string;
  tagline: string;
  description: string;
  highlights?: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: string;
}

export const projects: Project[] = [
  {
    title: "MakeMyShop",
    slug: "makemyshop",
    category: "Product-based project",
    status: "Under Development",
    statusColor: "amber",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1798183485/MakeMyShop_React_Storefront_Landing_Page_co3om3.png",
    hoverImage: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797647542/download_v8z3ej.jpg",
    tagline: "Convert Shopify storefront into React components using JSON.",
    description:
      "MakeMyShop turns your existing Shopify storefront into React components using JSON, so you can build and customise your store without rebuilding it from scratch.",
    highlights: [
      "Shopify to React: convert a storefront into reusable React components.",
      "JSON-driven: define layout and content in JSON, with no code changes needed.",
      "Seller dashboard: manage products, settings and JSON config in one place.",
      "Backend API: handles auth, data and JSON-to-component logic.",
    ],
    techStack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Vector Search"],
    githubUrl: "https://github.com/hrshvv/shopify-landing",
    liveUrl: "https://shopify-landing-indol.vercel.app/",
    featured: true,
    year: "2026",
  },
  {
    title: "GitSession",
    slug: "gitsession",
    category: "Personal project",
    status: "Completed",
    statusColor: "emerald",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797646641/GitShare__Temporary_Repository_Sharing_djydic.png",
    hoverImage: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797647542/download_v8z3ej.jpg",
    tagline: "Share GitHub repositories for a limited time.",
    description:
      "GitSession lets you share your GitHub repos with anyone for a limited time. Instead of adding collaborators or making a private repo public, you give someone temporary access, and it ends when the time is up.",
    highlights: [
      "Temporary access: share a repo for a limited time, then it's closed off.",
      "Any repo, anyone: share with anyone, even people without GitHub access.",
      "No permanent changes: no new collaborators and no switching a private repo to public.",
      "Simple sharing: one link to give access.",
    ],
    techStack: [
      "React 19",
      "Next.js 16",
      "Vite",
      "Tailwind CSS 4",
      "shadcn/Radix UI",
      "Framer Motion",
      "Monaco Editor",
      "Node.js",
      "Express 5",
      "MongoDB (Mongoose)",
      "GitHub OAuth",
      "Axios",
    ],
    githubUrl: "https://github.com/yourusername/nexdocs",
    liveUrl: "https://www.gitsession.com/",
    featured: true,
    year: "2026",
  },
  {
    title: "SessionStory",
    slug: "sessionstory",
    status: "Completed",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797646642/SessionStory_Dark_Analytics_Hero_yxu3el.png",
    hoverImage: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797647542/download_v8z3ej.jpg",
    tagline: "AI-powered developer monitoring & debugging platform",
    description:
      "SessionStory is an AI-powered developer monitoring and debugging platform that helps developers understand real user experiences by tracking user interactions, capturing errors, and identifying bugs. It uses AI to simplify debugging while prioritizing user privacy through automatic PII masking.",
    highlights: [
      "AI-Powered Detection: Identifies errors and user friction points using AI.",
      "Session Replay: Tracks user interactions to reproduce and debug issues.",
      "Privacy-First Design: Automatically masks sensitive user information (PII).",
      "Scalable Infrastructure: Built with React, Node.js, MongoDB and AWS Bedrock.",
    ],
    techStack: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS Bedrock",
      "Docker",
      "Vercel",
      "ExCloud",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/yourusername/trackwise",
    liveUrl: "https://www.sessionstory.co/",
    featured: true,
    year: "2025",
  },
  {
    title: "EDC JSS UNI Website",
    slug: "edcjssuni",
    status: "Completed",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797646643/EDC_Think_Big_Hero_Banner_ndpe1n.png",
    hoverImage: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797647542/download_v8z3ej.jpg",
    tagline: "Official website for EDC JSSUNI",
    description:
      "A full-stack digital platform for EDC JSSUN, combining an official organizational website with an event management portal. Successfully hosted 10+ events and facilitated 1,500+ student registrations through the platform.",
    highlights: [
      "Official Website: Showcases EDC's vision, team, initiatives, and achievements.",
      "Event Management: Online event discovery and registration.",
      "Team Collaboration: Team creation, member management, and project submissions.",
      "User Dashboard: Tracks registrations, submissions, and event updates.",
    ],
    techStack: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "REST APIs",
      "Git",
      "GitHub",
      "Vercel",
    ],
    githubUrl: "https://github.com/hrshvv/edc-frontend",
    liveUrl: "https://www.edcjssun.com/",
    featured: true,
    year: "2025",
  },
  {
    title: "Apex-Tip",
    slug: "apex-tip",
    status: "Under Development",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797646641/Apex_Tip_Cyber_Tech_Landing_Page_e1im1s.png",
    hoverImage: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797647542/download_v8z3ej.jpg",
    tagline: "Full-stack live-streamer tipping platform with AI text-to-speech.",
    description:
      "Apex-Tip is a full-stack live-streamer tipping platform where fans pay through customisable tip pages and creators get instant on-stream alerts with text-to-speech. Built with React, Next.js, Node/Express, MongoDB, and PostgreSQL.",
    highlights: [
      "Full-Stack Platform: Built a full-stack tipping platform using React, Next.js, Node/Express, MongoDB, and PostgreSQL.",
      "Payments Integration: Integrated payment checkout with webhook-based tip recording and payout settlement.",
      "Live Stream Overlay: Developed an OBS stream overlay with live tip alerts, AI text-to-speech, and a leaderboard.",
      "Page Builder: Created a template-driven page builder (LiquidJS) for no-code page customisation.",
    ],
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "LiquidJS",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "JWT",
      "Razorpay",
      "OpenAI TTS",
      "Cloudinary",
    ],
    githubUrl: "https://github.com/hrshvv/apex-tip-landing",
    liveUrl: "https://apextip-landing.vercel.app/",
    featured: false,
    year: "2026",
  },
];

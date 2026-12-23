export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "mail";
  previewImage?: string;
}

export interface Track {
  title: string;
  artist: string;
  src?: string;
}

export interface Profile {
  name: string;
  brand: string;
  avatarUrl?: string;
  avatarAltUrl?: string;
  githubUsername: string;
  role: string;
  availability: string;
  headline: string;
  tagline: string;
  bannerLines: string[];
  favoriteTracks: Track[];
  aboutParagraphs: string[];
  pillars: {
    title: string;
    description: string;
  }[];
  email: string;
  location: string;
  resumeUrl: string;
  resumeEmbedUrl: string;
  resumeDownloadUrl: string;
  siteUrl: string;
  socials: SocialLink[];
}

export const profile: Profile = {
  name: "Harsh Verma",
  brand: "hrsh",
  avatarUrl:
    "https://res.cloudinary.com/dh8cqlngr/image/upload/v1797785457/Nighttime_Portrait_with_Warm_Bokeh_Lights_begfqg.png",
  avatarAltUrl: "",
  githubUsername: "hrshvv",
  role: "Full Stack Developer",
  availability: "Open to opportunities",
  headline: "I build reliable systems from 0→1 and scale them from 1→100.",
  tagline:
    "Software Developer focused on building scalable full-stack applications and AI-powered solutions. Passionate about backend engineering, system design, and creating products that solve real-world problems through clean code and thoughtful engineering.",
  bannerLines: ["GRIND", "GRIND", "GRIND"],
  favoriteTracks: [
    {
      title: "The Less I Know the Better",
      artist: "Tame Impala",
      src: "/audio/the-less-i-know-the-better.mp3",
    },
    {
      title: "End of Beginning",
      artist: "Djo",
      src: "/audio/end-of-beginning.mp3",
    },
    {
      title: "Passionfruit",
      artist: "Drake",
      src: "/audio/passionfruit.mp3",
    },
    {
      title: "Apocalypse",
      artist: "Cigarettes After Sex",
      src: "/audio/apocalypse.mp3",
    },
    {
      title: "Get Lucky",
      artist: "Daft Punk, Pharrell Williams, Nile Rodgers",
      src: "/audio/get-lucky.mp3",
    },
  ],
  aboutParagraphs: [
    "I'm a software engineer with experience designing and shipping production backend services, APIs, and full-stack web applications. I care deeply about system reliability, clean abstractions, and interfaces that feel effortless to use.",
    "Whether it's architecting a database schema, optimizing service-to-service communication, or crafting a responsive frontend, I enjoy owning problems end-to-end—from first commit to production monitoring.",
  ],
  pillars: [
    {
      title: "Backend & System Design",
      description:
        "Designing resilient APIs, event-driven pipelines, and scalable data models built for low latency and clarity.",
    },
    {
      title: "Full-Stack Product Craft",
      description:
        "Shipping end-to-end TypeScript and React/Next.js applications with crisp UI, strong typing, and high performance.",
    },
    {
      title: "Infrastructure & DevOps",
      description:
        "Containerizing workloads, automating CI/CD workflows, and keeping deployments predictable and observable.",
    },
  ],
  email: "contach.hv727@gmail.com",
  location: "Noida, India",
  resumeUrl:
    "https://drive.google.com/file/d/1i_JWk6dnKKz2hHB8VRF_72bZCJwFRYcA/view?usp=drive_link",
  resumeEmbedUrl:
    "https://drive.google.com/file/d/1i_JWk6dnKKz2hHB8VRF_72bZCJwFRYcA/preview",
  resumeDownloadUrl:
    "https://drive.google.com/uc?export=download&id=1i_JWk6dnKKz2hHB8VRF_72bZCJwFRYcA",
  siteUrl: "https://www.harshverma.tech",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/hrshvv",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/harshverma727",
      icon: "linkedin",
    },
    {
      label: "X / Twitter",
      href: "https://x.com/_hrshv",
      icon: "twitter",
    },
    {
      label: "Email",
      href: "mailto:contach.hv727@gmail.com",
      icon: "mail",
    },
  ],
};

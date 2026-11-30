export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  location?: string;
  logo?: string;
  website?: string;
  highlights: string[];
}

export const leadershipItems: LeadershipItem[] = [
  {
    role: "Technical Co-Lead",
    organization: "EDC JSSUNI",
    period: "2024 — Present",
    location: "JSS UNIVERSITY, NOIDA",
    logo: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1758921039/vercelicon_tmuwhh.png",
    website: "https://www.edcjssun.com/",
    highlights: [
      "Led the technical team as **Technical Team Co-Lead**, overseeing technical operations and development initiatives for the **Entrepreneurship Development Cell (EDC)**.",
      "Designed and developed the **official EDC website** and an end-to-end **Event Management Platform**, enabling students to register for events, apply for recruitments, and access society-related services.",
      "Managed **technical operations** for EDC events, ensuring seamless execution of event-related technology, **digital infrastructure**, and technical requirements."
    ],
  },
  {
    role: "Associate Member",
    organization: "CSE Technical Council",
    period: "2025 — Present",
    location: "JSS UNIVERSITY, NOIDA",
    logo: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1788639511/ChatGPT_Image_Sep_6_2026_01_47_36_AM_kns90i.png",
    website: "https://www.ctcjssun.live/",
    highlights: [
      "Contributed as a member of the **Design and Creative Team (DCT)** at the **CSE Technical Council (CTC)**, supporting creative and technical initiatives.",
      "Designed and developed the **official CTC website**, focusing on user interface, functionality, and overall user experience.",
      "Managed **technical operations during CTC events**, ensuring smooth execution of event technology, digital infrastructure, and technical requirements."
    ],
  },
];

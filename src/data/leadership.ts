export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  location?: string;
  highlights: string[];
}

export const leadershipItems: LeadershipItem[] = [
  {
    role: "Technical Lead / Mentor",
    organization: "Developer Community",
    period: "2024 — Present",
    location: "Remote",
    highlights: [
      "Mentored peers on backend architecture, TypeScript, and system design fundamentals.",
      "Organized technical workshops and code review sessions for full-stack projects.",
    ],
  },
];

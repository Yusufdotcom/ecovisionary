export type TeamMember = {
  id: string;
  firstName: string;
  role: string;
  bio: string;
  photoSrc: string;
};

/** First names only — no last names, locations, or contact details. */
export const teamMembers: TeamMember[] = [
  {
    id: "iqra",
    firstName: "Iqra",
    role: "CEO",
    bio: "Guides EcoVisionary’s vision and keeps the garden, greenhouse, and community work growing together.",
    photoSrc: "/images/team/placeholder.svg",
  },
  {
    id: "hani",
    firstName: "Hani",
    role: "Leader",
    bio: "Leads day-to-day planting days and supports the team as they care for seedlings and young trees.",
    photoSrc: "/images/team/placeholder.svg",
  },
  {
    id: "yusuf",
    firstName: "Yusuf",
    role: "Garden coordinator",
    bio: "Plans watering rounds and helps keep the outdoor beds healthy through every season.",
    photoSrc: "/images/team/placeholder.svg",
  },
  {
    id: "abdi",
    firstName: "Abdi",
    role: "Greenhouse keeper",
    bio: "Watches temperature and trays so greenhouse seedlings stay strong until they are ready to move.",
    photoSrc: "/images/team/placeholder.svg",
  },
  {
    id: "muscab",
    firstName: "Muscab",
    role: "Community outreach",
    bio: "Shares our story with supporters and helps welcome visitors who want to plant or sponsor a tree.",
    photoSrc: "/images/team/placeholder.svg",
  },
];

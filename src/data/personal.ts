import type { Skill } from "@/types";

export const ROLE_TITLES = [
  "Frontend Developer",
  "React Developer",
  "Next.js Developer",
  "UI/UX Enthusiast",
] as const;

export const PERSONAL = {
  name: "Shahzod Qosimov",
  /** O‘z rasmingizni `public/profile.jpg` qo‘ying; yo‘q bo‘lsa placeholder ko‘rinadi */
  avatarUrl: "/profile.jpg",
  telegramHandle: "@Shahzod_Qosimov",
  telegramUrl: "https://t.me/Shahzod_Qosimov",
  githubHandle: "Shakhzod16",
  githubUrl: "https://github.com/Shakhzod16",
  instagramHandle: "shahzod_.qosimov",
  instagramUrl: "https://instagram.com/shahzod_.qosimov",
};

export const LINEAR_SKILLS: Skill[] = [
  { name: "HTML", level: 70 },
  { name: "CSS", level: 60 },
  { name: "SCSS", level: 55 },
  { name: "JS", level: 50 },
  { name: "React", level: 45 },
  { name: "Next.js", level: 40 },
  { name: "Python", level: 30 },
];

export const CIRCULAR_SKILLS: Skill[] = [
  { name: "Figma", level: 65 },
  { name: "Git/GitHub", level: 60 },
];

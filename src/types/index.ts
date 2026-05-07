export type Locale = "uz" | "ru" | "en";
export type Theme = "dark" | "light";

export interface Skill {
  name: string;
  level: number;
  color?: string;
}

export interface Project {
  id: number;
  title: string;
  description: Record<Locale, string>;
  tags: string[];
  github?: string;
  demo?: string;
  emoji: string;
  color: string;
  category: string;
}

export interface NavItem {
  key: string;
  href: string;
}

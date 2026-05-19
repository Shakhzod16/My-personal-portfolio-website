import type { Project } from "@/types";

/** Kartochka boshidagi gradientlar — rasmdagi issiq neytral paleta */
export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce App",
    description: {
      uz: "Next.js, TypeScript va Tailwind yordamida yaratilgan onlayn do‘kon platformasi.",
      ru: "Платформа интернет-магазина на Next.js, TypeScript и Tailwind.",
      en: "Shopping platform built with Next.js, TypeScript, and Tailwind.",
    },
    tags: ["Next.js", "TypeScript", "Tailwind"],
    github: "https://github.com/Shakhzod16",
    demo: "https://github.com/Shakhzod16",
    emoji: "🛒",
    color: "from-[#4a4238] via-[#57534e] to-[#6b5544]",
    category: "Next.js",
  },
  {
    id: 2,
    title: "Weather Dashboard",
    description: {
      uz: "React, JavaScript va API integratsiyasi bilan real-time ob-havo paneli.",
      ru: "Панель погоды в реальном времени на React, JavaScript и с интеграцией API.",
      en: "Real-time weather dashboard built with React, JavaScript, and API.",
    },
    tags: ["React", "JavaScript", "API"],
    github: "https://github.com/Shakhzod16",
    emoji: "⛅",
    color: "from-[#64748b] via-[#78716c] to-[#57534e]",
    category: "React",
  },
  {
    id: 3,
    title: "Portfolio Design",
    description: {
      uz: "Figma va CSS yordamida tayyorlangan UI/UX dizayn loyihasi.",
      ru: "UI/UX дизайн-проект, выполненный в Figma и CSS.",
      en: "UI/UX design project created with Figma and CSS.",
    },
    tags: ["Figma", "CSS"],
    github: "https://github.com/Shakhzod16",
    emoji: "🎨",
    color: "from-[#a67c52] via-[#c4a574] to-[#8b7355]",
    category: "UI/UX",
  },
  {
    id: 4,
    title: "Task Manager",
    description: {
      uz: "Vazifalarni boshqarish uchun: React frontend va Python backend asosidagi produktivlik ilovasi.",
      ru: "Приложение для продуктивности: React (frontend) и Python (backend).",
      en: "Productivity app with a React frontend and a Python backend.",
    },
    tags: ["React", "Python"],
    github: "https://github.com/Shakhzod16",
    demo: "https://github.com/Shakhzod16",
    emoji: "✅",
    color: "from-[#4f5a45] via-[#5f6654] to-[#6b7160]",
    category: "Python",
  },
  {
    id: 5,
    title: "Blog Platform",
    description: {
      uz: "Next.js va TypeScript asosidagi kontent boshqaruvli blog platforma.",
      ru: "Блог-платформа с управлением контентом на Next.js и TypeScript.",
      en: "Content management blog platform built with Next.js and TypeScript.",
    },
    tags: ["Next.js", "TypeScript"],
    github: "https://github.com/Shakhzod16",
    demo: "https://github.com/Shakhzod16",
    emoji: "📝",
    color: "from-[#443832] via-[#57534e] to-[#716155]",
    category: "Next.js",
  },
];

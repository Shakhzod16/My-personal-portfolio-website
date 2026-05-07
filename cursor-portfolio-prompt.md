# 🚀 SHAHZOD QOSIMOV — TO'LIQ PORTFOLIO SAYT CURSOR PROMPTI

> Bu faylni Cursor'da ochib, barcha matnni `Ctrl+A` bilan tanlang va Cursor Composer'ga (`Ctrl+I`) yapishtirib yuboring.

---

## ═══════════════════════════════════════════
## CURSOR COMPOSER UCHUN TO'LIQ PROMPT
## ═══════════════════════════════════════════

```
You are a senior full-stack developer. Build me a COMPLETE, PRODUCTION-READY personal portfolio website from scratch. Do not skip any file. Create every single file listed below with full working code.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OWNER INFO (use exactly these details everywhere):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: Shahzod Qosimov
Telegram: @Shahzod_Qosimov → https://t.me/Shahzod_Qosimov
GitHub: Shakhzod16 → https://github.com/Shakhzod16
Instagram: shahzod_.qosimov → https://instagram.com/shahzod_.qosimov
Role titles (cycle in typing animation): "Frontend Developer", "React Developer", "Next.js Developer", "UI/UX Enthusiast"

Skills (name + percentage):
  HTML        → 70%
  CSS         → 60%
  SCSS        → 55%
  JavaScript  → 50%
  React       → 45%
  Next.js     → 40%
  Python      → 30%
  Figma       → 65%
  Git/GitHub  → 60%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECH STACK (mandatory, no alternatives):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Framework   : Next.js 14 (App Router)
Language    : TypeScript (strict mode, no "any")
Styling     : Tailwind CSS + CSS Variables
Animations  : Framer Motion (every section)
i18n        : next-intl (uz, ru, en — 3 full languages)
Theme       : next-themes (dark/light, default: dark)
Icons       : lucide-react
Components  : shadcn/ui
Fonts       : "Space Grotesk" (headings) + "Inter" (body) from next/font/google

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN SYSTEM:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Dark mode colors:
  --bg-primary   : #050505
  --bg-secondary : #0f0f0f
  --bg-card      : #141414
  --text-primary : #fafafa
  --text-muted   : #71717a
  --accent       : #6366f1   (indigo)
  --accent-hover : #818cf8
  --border       : #1f1f1f
  --gradient     : linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)

Light mode colors:
  --bg-primary   : #ffffff
  --bg-secondary : #f4f4f5
  --bg-card      : #ffffff
  --text-primary : #09090b
  --text-muted   : #71717a
  --accent       : #6366f1
  --accent-hover : #4f46e5
  --border       : #e4e4e7
  --gradient     : linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COMPLETE FILE STRUCTURE TO CREATE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

portfolio/
├── .cursorrules
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── middleware.ts
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── [locale]/
│   │       ├── layout.tsx
│   │       └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   └── Contact.tsx
│   │   └── common/
│   │       ├── ThemeToggle.tsx
│   │       ├── LanguageSwitcher.tsx
│   │       ├── AnimatedSection.tsx
│   │       ├── GradientText.tsx
│   │       └── CustomCursor.tsx
│   ├── i18n/
│   │   ├── config.ts
│   │   └── locales/
│   │       ├── uz.json
│   │       ├── ru.json
│   │       └── en.json
│   ├── data/
│   │   ├── personal.ts
│   │   └── projects.ts
│   ├── hooks/
│   │   ├── useScrollProgress.ts
│   │   └── useInView.ts
│   ├── lib/
│   │   └── utils.ts
│   └── types/
│       └── index.ts

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION-BY-SECTION REQUIREMENTS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

─── 1. NAVBAR ─────────────────────────────────
- Fixed top, full width
- On scroll: add backdrop-blur-xl + border-bottom with 0.4 opacity background (glassmorphism)
- Left: "SQ" logo — letters each have gradient color, subtle hover rotation
- Center: nav links — Home, About, Skills, Projects, Contact
  • Each link: underline slides in from left on hover (CSS transform scaleX)
  • Active link: gradient color + bold
  • Smooth scroll to section on click
- Right side:
  • Language switcher: dropdown shows UZ 🇺🇿 | RU 🇷🇺 | EN 🇬🇧 flags + text, current lang highlighted
  • Theme toggle: animated sun↔moon icon rotation (180deg spin on switch)
- Mobile (< 768px):
  • Hamburger icon (3 lines → X animation)
  • Full-screen overlay menu slides in from right (framer-motion x: "100%"→0)
  • All links + lang + theme inside overlay
- Framer Motion: navbar slides down from y:-60 on mount, stagger nav items

─── 2. HERO ───────────────────────────────────
- Full viewport height (100vh), vertically + horizontally centered
- Animated mesh gradient background (CSS animation, slow color shift, 8s loop)
- Floating orbs: 3 blurred circles (purple, indigo, pink) with slow float animation
- Custom animated cursor: small dot that follows mouse with lag (framer-motion spring)
- Content (stagger reveal, each item 0.15s delay, y: 40→0, opacity: 0→1):
  1. Badge pill: "Available for work 🟢" — pulsing green dot animation
  2. Greeting: "Salom! Men" (changes per language)
  3. Name: "Shahzod Qosimov" — large (clamp 3rem to 6rem), gradient text (indigo→purple→pink)
  4. Typing animation: roles cycle with cursor blink
  5. Short bio (1 line, in current language)
  6. Two buttons:
     • Primary: "Loyihalar →" (gradient bg, hover: scale 1.05 + shadow glow)
     • Secondary: "CV Yuklab olish ↓" (outline border, hover: fill with accent)
  7. Social row: Telegram | GitHub | Instagram icon-links with hover lift
  8. Scroll down indicator: bouncing arrow at bottom center

─── 3. ABOUT ──────────────────────────────────
- Two-column layout (left: text, right: visual card)
- Section title with gradient underline that grows on scroll
- Left column:
  • 3–4 paragraphs of bio in current language
  • Key facts row: "2+ Years Coding", "10+ Projects", "3 Languages"
  • Each fact: number animates count-up when in viewport
- Right column:
  • Code snippet card (dark background always) showing fake terminal:
    ```typescript
    const shahzod = {
      location: "Toshkent, O'zbekiston 🇺🇿",
      passion: "Building beautiful UIs",
      learning: ["Next.js", "TypeScript"],
      hobbies: ["Coding", "Design", "Music"],
      available: true,
    };
    ```
  • Syntax highlighting colors (comment=gray, key=purple, value=green/orange)
  • Blinking cursor at end
- Framer Motion: left slides from left, right slides from right


─── 5. PROJECTS ───────────────────────────────
- Filter tabs: "Barchasi" | "React" | "Next.js" | "Python" | "UI/UX"
  • Active tab: gradient background, smooth slide indicator (framer-motion layoutId)
- 3-column responsive grid (1→2→3 cols)
- Create 5 sample projects in src/data/projects.ts:
  1. E-Commerce App (Next.js, TypeScript, Tailwind) — Shopping platform
  2. Weather Dashboard (React, JavaScript, API) — Real-time weather
  3. Portfolio Design (Figma, CSS) — UI/UX design project
  4. Task Manager (React, Python backend) — Productivity app
  5. Blog Platform (Next.js, TypeScript) — Content management

- Each project card:
  • Top: gradient placeholder image area with project icon/emoji centered
  • Badge row: tech stack tags (each tag has unique color)
  • Title (bold) + 2-line description
  • Bottom: "GitHub →" link + "Demo →" link (if available)
  • Hover: translateY(-8px) + box-shadow glow in accent color + border color change
  • Framer Motion: scale 0.95→1 on mount, stagger 0.15s

─── 6. CONTACT ────────────────────────────────
- Background: subtle grid pattern (CSS background-image with small dots)
- Centered layout, max-width 700px
- Title + subtitle (per language)
- 3 large clickable cards (side by side on desktop, stacked on mobile):

  TELEGRAM card:
  • Icon: paper plane (lucide Send)
  • Label: "Telegram"
  • Value: "@Shahzod_Qosimov"
  • Link: https://t.me/Shahzod_Qosimov
  • Hover color: #0088cc (Telegram blue)

  GITHUB card:
  • Icon: Github (lucide Github)
  • Label: "GitHub"
  • Value: "Shakhzod16"
  • Link: https://github.com/Shakhzod16
  • Hover color: #6366f1 (indigo)

  INSTAGRAM card:
  • Icon: Instagram (lucide Instagram)
  • Label: "Instagram"
  • Value: "shahzod_.qosimov"
  • Link: https://instagram.com/shahzod_.qosimov
  • Hover color: #e1306c (Instagram pink)

- Each card hover: background fills with brand color (10% opacity), border becomes brand color, icon grows scale 1.2, arrow appears sliding in from left
- Framer Motion: cards fan in with rotateY 30→0 stagger

─── 7. FOOTER ─────────────────────────────────
- Dark background (even in light mode: slightly darker than page)
- Left: "SQ" logo + tagline in current language
- Center: nav links row
- Right: social icons row
- Bottom line: "© 2025 Shahzod Qosimov. Built with Next.js & ❤️"
- Hover on social icons: color changes to brand color + scale 1.2

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i18n — ALL 3 LANGUAGES COMPLETE TRANSLATIONS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

uz.json — Uzbek (primary):
{
  "nav": {
    "home": "Bosh sahifa",
    "about": "Men haqimda",
    "skills": "Ko'nikmalar",
    "projects": "Loyihalar",
    "contact": "Aloqa"
  },
  "hero": {
    "greeting": "Salom! Men",
    "badge": "Ishga tayyor 🟢",
    "bio": "Zamonaviy veb ilovalar yaratuvchi frontend dasturchi",
    "cta_projects": "Loyihalarni ko'rish",
    "cta_cv": "CV Yuklab olish"
  },
  "about": {
    "title": "Men haqimda",
    "p1": "Men Shahzod Qosimov — O'zbekistonlik frontend dasturchiman. Zamonaviy va foydalanuvchiga qulay veb saytlar yaratishga ixtisoslashganman.",
    "p2": "HTML, CSS, JavaScript va React texnologiyalari bilan ishlash tajribam bor. Next.js va TypeScript bo'yicha faol o'rganib bormoqdaman.",
    "p3": "Har bir loyihada nafaqat ishlashi, balki dizayni ham mukammal bo'lishiga harakat qilaman.",
    "stat1": "Yil tajriba",
    "stat2": "Loyihalar",
    "stat3": "Texnologiyalar"
  },
  "skills": {
    "title": "Ko'nikmalarim",
    "subtitle": "Men ishlagan texnologiyalar",
    "tools": "Ishchi vositalar"
  },
  "projects": {
    "title": "Loyihalarim",
    "subtitle": "Men yaratgan ba'zi ishlar",
    "filter_all": "Barchasi",
    "view_code": "Kod",
    "view_demo": "Demo"
  },
  "contact": {
    "title": "Bog'laning",
    "subtitle": "Hamkorlik yoki savol bo'lsa, menga yozing"
  },
  "footer": {
    "tagline": "Kodni sevib yozaman",
    "rights": "Barcha huquqlar himoyalangan"
  }
}

ru.json — Russian:
{
  "nav": {
    "home": "Главная",
    "about": "Обо мне",
    "skills": "Навыки",
    "projects": "Проекты",
    "contact": "Контакт"
  },
  "hero": {
    "greeting": "Привет! Я",
    "badge": "Открыт к работе 🟢",
    "bio": "Frontend разработчик, создающий современные веб-приложения",
    "cta_projects": "Смотреть проекты",
    "cta_cv": "Скачать CV"
  },
  "about": {
    "title": "Обо мне",
    "p1": "Я Шахзод Қосимов — frontend разработчик из Узбекистана. Специализируюсь на создании современных и удобных веб-сайтов.",
    "p2": "Имею опыт работы с HTML, CSS, JavaScript и React. Активно изучаю Next.js и TypeScript.",
    "p3": "В каждом проекте стремлюсь к совершенству не только в функциональности, но и в дизайне.",
    "stat1": "Года опыта",
    "stat2": "Проекты",
    "stat3": "Технологии"
  },
  "skills": {
    "title": "Мои навыки",
    "subtitle": "Технологии с которыми я работаю",
    "tools": "Инструменты"
  },
  "projects": {
    "title": "Мои проекты",
    "subtitle": "Некоторые из моих работ",
    "filter_all": "Все",
    "view_code": "Код",
    "view_demo": "Демо"
  },
  "contact": {
    "title": "Связаться",
    "subtitle": "Напишите мне для сотрудничества или вопросов"
  },
  "footer": {
    "tagline": "Пишу код с любовью",
    "rights": "Все права защищены"
  }
}

en.json — English:
{
  "nav": {
    "home": "Home",
    "about": "About",
    "skills": "Skills",
    "projects": "Projects",
    "contact": "Contact"
  },
  "hero": {
    "greeting": "Hi there! I'm",
    "badge": "Open to work 🟢",
    "bio": "Frontend developer crafting modern & beautiful web experiences",
    "cta_projects": "View Projects",
    "cta_cv": "Download CV"
  },
  "about": {
    "title": "About Me",
    "p1": "I'm Shahzod Qosimov, a frontend developer from Uzbekistan passionate about creating modern, user-friendly websites.",
    "p2": "I have experience with HTML, CSS, JavaScript and React. Currently advancing my skills in Next.js and TypeScript.",
    "p3": "In every project I aim for perfection in both functionality and design.",
    "stat1": "Years Coding",
    "stat2": "Projects",
    "stat3": "Technologies"
  },
  "skills": {
    "title": "My Skills",
    "subtitle": "Technologies I work with",
    "tools": "Tools & Software"
  },
  "projects": {
    "title": "My Projects",
    "subtitle": "Some of my recent work",
    "filter_all": "All",
    "view_code": "Code",
    "view_demo": "Demo"
  },
  "contact": {
    "title": "Get In Touch",
    "subtitle": "Write to me for collaboration or any questions"
  },
  "footer": {
    "tagline": "Writing code with passion",
    "rights": "All rights reserved"
  }
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ANIMATION SPECIFICATIONS (Framer Motion):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Page load (layout.tsx AnimatePresence):
  initial: { opacity: 0 }
  animate: { opacity: 1 }
  transition: { duration: 0.4 }

Section entrance (reusable AnimatedSection component):
  initial: { opacity: 0, y: 50 }
  whileInView: { opacity: 1, y: 0 }
  viewport: { once: true, margin: "-100px" }
  transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }

Stagger container:
  variants: { 
    hidden: {}, 
    show: { transition: { staggerChildren: 0.12 } } 
  }

Card hover:
  whileHover: { y: -8, transition: { duration: 0.2 } }

Button hover:
  whileHover: { scale: 1.05 }
  whileTap: { scale: 0.97 }

Skill bar fill (on inView):
  initial: { width: "0%" }
  animate: { width: "X%" }
  transition: { duration: 1.2, ease: "easeOut", delay: index * 0.1 }

Navbar on scroll:
  Add class with backdrop-blur + bg-opacity when window.scrollY > 50

Hero background orbs:
  CSS keyframes float: translateY(-20px) loop 6s ease-in-out infinite

Custom cursor:
  useSpring with stiffness: 500, damping: 28
  Small dot (8px) + ring (40px) both follow mouse

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GLOBAL CSS REQUIREMENTS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In globals.css:
- All CSS variables for both themes (listed in Design System above)
- Custom scrollbar: width 6px, track transparent, thumb accent color, border-radius 3px
- ::selection: background accent color, text white
- Smooth scroll: html { scroll-behavior: smooth }
- Theme transition: *, *::before, *::after { transition: background-color 0.3s, border-color 0.3s }
- Hide default cursor when custom cursor is active: body { cursor: none }
- Gradient text utility: .gradient-text { background: var(--gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent }
- Glassmorphism utility: .glass { backdrop-filter: blur(16px); background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08) }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NEXT.CONFIG.JS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- next-intl plugin configured
- locales: ['uz', 'ru', 'en'], defaultLocale: 'uz'
- images: domains for any external images
- experimental: { optimizeCss: true }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MIDDLEWARE.TS (next-intl routing):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Intercept all requests
- Detect browser language, redirect to /uz /ru or /en
- Default: /uz
- Matcher: exclude api, _next, static files

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TYPESCRIPT TYPES (src/types/index.ts):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export type Locale = 'uz' | 'ru' | 'en'
export type Theme = 'dark' | 'light'
export interface Skill { name: string; level: number; color?: string }
export interface Project { id: number; title: string; description: Record<Locale, string>; tags: string[]; github?: string; demo?: string; emoji: string; color: string; category: string }
export interface NavItem { key: string; href: string }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TAILWIND.CONFIG.TS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- darkMode: 'class'
- content: all src files
- theme.extend:
  • colors: map all CSS variables as Tailwind colors
  • fontFamily: { grotesk: ['Space Grotesk'], inter: ['Inter'] }
  • animation: { float: 'float 6s ease-in-out infinite', pulse-slow: 'pulse 3s ease-in-out infinite', gradient: 'gradient 8s ease infinite' }
  • keyframes: { float: { '0%,100%': {transform:'translateY(0)'}, '50%': {transform:'translateY(-20px)'} } }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PERFORMANCE & BEST PRACTICES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- All section components: use 'use client' directive
- Use React.lazy + Suspense for Projects section
- next/image for all images with priority on hero
- No console.log in production code
- ESLint: no errors, no warnings
- All interactive elements: proper aria-labels
- Focus visible styles for keyboard navigation
- Add loading="lazy" to non-critical images

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FINAL OUTPUT REQUIREMENT:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
After creating ALL files:
1. Run: npm install (list all required packages)
2. Verify: npm run build — must pass with 0 errors
3. The site must be fully functional at http://localhost:3000
4. Language switching must work: /uz /ru /en routes
5. Dark/light toggle must persist across page refreshes
6. ALL animations must trigger correctly on scroll
7. Mobile responsive: works perfectly at 375px width

Start by creating the package.json with all dependencies, then create every file in order. Do not stop until ALL files are created and the project is complete.
```

---

## 📋 CURSOR'DA QANDAY ISHLATISH:

### Usul 1 — Composer (Tavsiya etiladi):
1. `Ctrl + I` → Cursor Composer ochiladi
2. Yuqoridagi prompt matnini to'liq ko'chiring
3. Composer'ga yapishtirib Enter bosing
4. Cursor hamma fayllarni avtomatik yaratadi

### Usul 2 — Chat orqali:
1. `Ctrl + L` → Cursor Chat ochiladi
2. Promptni yuboring
3. Har bir javobdan so'ng "Continue" deb yozing

### Usul 3 — Bo'lib-bo'lib:
Agar bir marta ishlamasa, seksiyalar bo'yicha yuboring:
```
First create the project structure, package.json, 
next.config.js, tailwind.config.ts, tsconfig.json, 
middleware.ts and globals.css
```
Keyin:
```
Now create the i18n files: uz.json, ru.json, en.json 
and src/i18n/config.ts
```
Keyin har bir komponent uchun alohida.

---

## ⚡ INSTALL BUYRUQLARI:

```bash
# 1. Loyiha yaratish
npx create-next-app@latest portfolio \
  --typescript --tailwind --eslint \
  --app --src-dir --import-alias "@/*"

# 2. Papkaga kirish
cd portfolio

# 3. Kutubxonalar o'rnatish
npm install framer-motion next-themes next-intl \
  lucide-react clsx tailwind-merge \
  react-intersection-observer \
  react-type-animation

# 4. shadcn/ui
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card badge

# 5. Cursor'da ochish
cursor .

# 6. Dev server
npm run dev
```

---

## 🚀 DEPLOY (Vercel):

```bash
git init
git add .
git commit -m "🚀 Initial portfolio commit"
git remote add origin https://github.com/Shakhzod16/portfolio.git
git push -u origin main
# → vercel.com da GitHub'dan import qiling → 1 click deploy
```

---

*Yaratuvchi: Shahzod Qosimov | GitHub: Shakhzod16*

import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://my-personal-portfolio-website-sand.vercel.app"),
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico" },
  title: "Shahzod Qosimov — Portfolio",
  description:
    "Frontend developer crafting Next.js-powered experiences across Uzbekistan and beyond.",
  openGraph: {
    title: "Shahzod Qosimov — Portfolio",
    description:
      "Modern portfolio covering React, Next.js, Tailwind CSS, localization, design systems.",
    type: "website",
    url: "https://my-personal-portfolio-website-sand.vercel.app",
    siteName: "Shahzod Qosimov",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shahzod Qosimov — Portfolio",
    description: "Frontend developer | Next.js | React | Uzbekistan",
  },
  keywords: [
    "frontend developer",
    "Next.js",
    "React",
    "Shahzod Qosimov",
    "Uzbekistan",
    "portfolio",
  ],
  authors: [{ name: "Shahzod Qosimov", url: "https://github.com/Shakhzod16" }],
  robots: { index: true, follow: true },
};

type Props = Readonly<{ children: React.ReactNode }>;

export default function RootLayout({ children }: Props) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${spaceGrotesk.variable} ${inter.variable} bg-bg-primary text-text-primary font-inter`}
      >
        <ThemeProvider
          attribute="class"
          enableSystem={false}
          storageKey="shahzod-portfolio-theme"
          defaultTheme="dark"
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

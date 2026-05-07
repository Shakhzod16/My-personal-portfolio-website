import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://shahzod-portfolio.vercel.app/uz",
      lastModified: new Date(),
    },
    {
      url: "https://shahzod-portfolio.vercel.app/ru",
      lastModified: new Date(),
    },
    {
      url: "https://shahzod-portfolio.vercel.app/en",
      lastModified: new Date(),
    },
  ];
}

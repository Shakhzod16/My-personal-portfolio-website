import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://my-personal-portfolio-website-sand.vercel.app/uz",
      lastModified: new Date(),
    },
    {
      url: "https://my-personal-portfolio-website-sand.vercel.app/ru",
      lastModified: new Date(),
    },
    {
      url: "https://my-personal-portfolio-website-sand.vercel.app/en",
      lastModified: new Date(),
    },
  ];
}

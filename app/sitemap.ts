import type { MetadataRoute } from "next";
import { articles, authors, categories } from "../lib/articles";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://pressio-news.example.com";

function toSlug(value: string) {
  return value.toLowerCase().replaceAll(" ", "-");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: SITE_URL,
    lastModified: new Date(),
    changeFrequency: "hourly",
    priority: 1,
  };

  const categoryEntries: MetadataRoute.Sitemap = categories.map(
    (category) => ({
      url: `${SITE_URL}/category/${toSlug(category)}`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.8,
    })
  );

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/article/${article.slug}`,
    lastModified: article.isoDate ? new Date(article.isoDate) : new Date(),
    changeFrequency: "daily",
    priority: article.breaking ? 0.9 : 0.6,
  }));

  const authorEntries: MetadataRoute.Sitemap = authors.map((author) => ({
    url: `${SITE_URL}/author/${author.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  return [homeEntry, ...categoryEntries, ...articleEntries, ...authorEntries];
}

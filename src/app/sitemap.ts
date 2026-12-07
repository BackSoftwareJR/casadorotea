import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { SITE_URL } from "@/lib/site";

const CONTENT_UPDATED = new Date("2026-12-07");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/casa-famiglia",
    "/ingresso",
    "/domande-frequenti",
    "/dove-siamo",
    "/contatti",
    "/blog",
    "/privacy-policy",
    "/cookie-policy",
  ];

  return [
    ...pages.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: path === "" ? "weekly" as const : "monthly" as const,
      priority: path === "" ? 1 : path === "/contatti" || path === "/casa-famiglia" ? 0.9 : 0.7,
    })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}

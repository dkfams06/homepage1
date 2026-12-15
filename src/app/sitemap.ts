import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { absoluteUrl, categoryIds, doctorIds, languageAlternates, postIds } from "@/lib/seo";

/**
 * Indexable pages only (privacy/terms drafts and admin are noindex and excluded).
 * lastModified is set only where the content carries a real date (blog posts);
 * changefreq/priority are omitted because search engines ignore them.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getDictionary("ko")).posts;
  const pages: { path: string; lastModified?: string }[] = [
    { path: "" },
    { path: "/about" },
    { path: "/about/doctors" },
    ...doctorIds.map((id) => ({ path: `/about/doctors/${id}` })),
    { path: "/about/faq" },
    { path: "/service" },
    ...categoryIds.map((id) => ({ path: `/service/${id}` })),
    { path: "/blog", lastModified: posts.map((post) => post.date).sort().at(-1) },
    ...postIds.map((id) => ({ path: `/blog/${id}`, lastModified: posts.find((post) => post.id === id)?.date })),
    { path: "/inquire" },
  ];

  return locales.flatMap((locale) =>
    pages.map(({ path, lastModified }) => ({
      url: absoluteUrl(locale, path),
      ...(lastModified ? { lastModified } : {}),
      alternates: { languages: languageAlternates(path) },
    })),
  );
}

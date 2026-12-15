import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/**
 * All crawlers (search and AI) may fetch public pages. Admin pages are not
 * disallowed here on purpose: they carry noindex (meta + X-Robots-Tag), and a
 * Disallow would stop crawlers from ever seeing that noindex.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

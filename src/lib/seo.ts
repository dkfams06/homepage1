import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Canonical origin. Set NEXT_PUBLIC_SITE_URL to the confirmed production domain.
 * Until then Vercel's production domain (a platform system variable) is used, and
 * local builds fall back to localhost. No domain is hard-coded here on purpose.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/+$/, "");

/** Path without locale, e.g. "" for home or "/about/faq". */
export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}

export function absoluteUrl(locale: Locale, path: string): string {
  return `${siteUrl}${localePath(locale, path)}`;
}

/** hreflang map for one page: every locale plus x-default (the default locale). */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, absoluteUrl(locale, path)])),
    "x-default": absoluteUrl(defaultLocale, path),
  };
}

/**
 * Per-page metadata with canonical, hreflang and Open Graph. Metadata merges
 * shallowly, so openGraph is rebuilt here instead of inheriting the home values.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  dictionary,
  type = "website",
  robots,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  dictionary: Pick<Dictionary, "site" | "meta">;
  type?: "website" | "article";
  robots?: Metadata["robots"];
}): Metadata {
  const url = absoluteUrl(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type,
      url,
      locale: dictionary.meta.ogLocale,
      siteName: dictionary.site.name,
      title,
      description,
    },
    ...(robots ? { robots } : {}),
  };
}

/** Stable JSON-LD identifiers shared across pages. */
export const schemaIds = {
  organization: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
  page: (locale: Locale, path: string) => `${absoluteUrl(locale, path)}#webpage`,
  breadcrumb: (locale: Locale, path: string) => `${absoluteUrl(locale, path)}#breadcrumb`,
};

export function breadcrumbList(locale: Locale, path: string, items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": schemaIds.breadcrumb(locale, path),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(locale, item.path),
    })),
  };
}

/** Route parameters shared by generateStaticParams and the sitemap. */
export const doctorIds = ["doctor-1", "doctor-2", "doctor-3"] as const;
export const postIds = ["post-1", "post-2", "post-3"] as const;
export const categoryIds = ["eyes", "nose", "contour", "lifting", "skin", "body", "cases"] as const;

/**
 * WebPage (or a subtype such as MedicalWebPage / FAQPage) plus its BreadcrumbList.
 * `crumbs` lists the trail after the home item; the last entry is this page.
 */
export function pageGraph({
  locale,
  path,
  name,
  homeName,
  crumbs,
  type = "WebPage",
  description,
  extra = {},
  nodes = [],
}: {
  locale: Locale;
  path: string;
  name: string;
  homeName: string;
  crumbs: { name: string; path: string }[];
  type?: string;
  description?: string;
  extra?: Record<string, unknown>;
  /** Additional graph nodes, e.g. a BlogPosting. */
  nodes?: Record<string, unknown>[];
}): { "@graph": Record<string, unknown>[] } {
  return {
    "@graph": [
      {
        "@type": type,
        "@id": schemaIds.page(locale, path),
        url: absoluteUrl(locale, path),
        name,
        ...(description ? { description } : {}),
        inLanguage: locale,
        isPartOf: { "@id": schemaIds.website },
        breadcrumb: { "@id": schemaIds.breadcrumb(locale, path) },
        ...extra,
      },
      breadcrumbList(locale, path, [{ name: homeName, path: "" }, ...crumbs]),
      ...nodes,
    ],
  };
}

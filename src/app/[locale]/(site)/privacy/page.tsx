import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDictionary(locale);
  // 확정 전 초안이므로 noindex 유지(사이트맵에서도 제외).
  return pageMetadata({
    locale,
    path: "/privacy",
    title: `${d.legal.privacy.title} | ${d.site.name}`,
    description: d.legal.privacy.body,
    dictionary: d,
    robots: { index: false, follow: true },
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDictionary(locale);
  return <LegalPage locale={locale} content={d.legal} kind="privacy" />;
}

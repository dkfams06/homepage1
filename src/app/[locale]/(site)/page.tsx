import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { MainVisual } from "@/components/sections/MainVisual";
import { QuickServices } from "@/components/sections/QuickServices";
import { HomeDoctors } from "@/components/sections/HomeDoctors";
import { HomeFeatures } from "@/components/sections/HomeFeatures";
import { HomeSafety } from "@/components/sections/HomeSafety";
import { LocationHours } from "@/components/sections/LocationHours";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { absoluteUrl, pageMetadata, schemaIds, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return pageMetadata({ locale, path: "", title: dictionary.meta.title, description: dictionary.meta.description, dictionary });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = await getDictionary(locale);
  const labels = dictionary.uiParts.labels;

  // 확인된 정보(기관명·사이트 주소)만 넣는다. 주소·전화·평점은 확정 전까지 생략.
  const jsonLd = {
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": schemaIds.organization,
        name: dictionary.site.name,
        alternateName: dictionary.site.nameEn,
        url: siteUrl,
        medicalSpecialty: "PlasticSurgery",
      },
      {
        "@type": "WebSite",
        "@id": schemaIds.website,
        url: siteUrl,
        name: dictionary.site.name,
        publisher: { "@id": schemaIds.organization },
        inLanguage: ["ko", "en", "zh", "ja"],
      },
      {
        "@type": "WebPage",
        "@id": schemaIds.page(locale, ""),
        url: absoluteUrl(locale, ""),
        name: dictionary.meta.title,
        inLanguage: locale,
        isPartOf: { "@id": schemaIds.website },
        about: { "@id": schemaIds.organization },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainVisual content={dictionary.home.visual} name={dictionary.site.nameEn.split(" ")[0]} />
      <QuickServices
        content={dictionary.home.quick}
        categories={dictionary.categories}
        label={labels.services}
        locale={locale}
      />
      <HomeDoctors content={dictionary.home.doctors} doctors={dictionary.clinic.doctors} label={labels.doctors} locale={locale} />
      <HomeFeatures content={dictionary.home.features} clinic={dictionary.clinic} label={labels.features} />
      <HomeSafety content={dictionary.home.safety} items={dictionary.clinic.safety} label={labels.safety} />
      <LocationHours content={dictionary.home.location} clinic={dictionary.clinic} label={labels.location} />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { ServiceExplorer } from "@/components/sections/ServiceExplorer";
import { CategoryMarquee } from "@/components/sections/CategoryMarquee";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { BodySection } from "@/components/sections/BodySection";
import { Differences } from "@/components/sections/Differences";
import { Process } from "@/components/sections/Process";
import { Team } from "@/components/sections/Team";
import { TrustSection } from "@/components/sections/TrustSection";
import { InquireCta } from "@/components/sections/InquireCta";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { ContactUs } from "@/components/sections/ContactUs";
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
      <Hero content={dictionary.home.hero} locale={locale} />
      <Philosophy content={dictionary.home.philosophy} locale={locale} />
      <ServiceExplorer
        content={dictionary.home.services}
        categories={dictionary.categories}
        locale={locale}
        ui={dictionary.ui.services}
      />
      <CategoryMarquee
        content={dictionary.home.marquee}
        categories={dictionary.categories}
        locale={locale}
        ui={dictionary.ui.marquee}
      />
      <BeforeAfterSection
        content={dictionary.home.beforeAfter}
        locale={locale}
        ui={dictionary.ui.beforeAfter}
      />
      <BodySection content={dictionary.home.body} locale={locale} />
      <Differences content={dictionary.home.differences} />
      <Process content={dictionary.home.process} />
      <Team content={dictionary.home.team} doctors={dictionary.doctors} locale={locale} />
      <TrustSection
        content={dictionary.home.trust}
        facts={dictionary.trustFacts}
        reviews={dictionary.reviews}
      />
      <InquireCta content={dictionary.home.inquire} site={dictionary.site} locale={locale} />
      <BlogPreview
        content={dictionary.home.blog}
        posts={dictionary.posts}
        locale={locale}
      />
      <ContactUs content={dictionary.contact} site={dictionary.site} ui={dictionary.ui.location} />
    </>
  );
}

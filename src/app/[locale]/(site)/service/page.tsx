import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuickLinkGrid } from "@/components/ui/QuickLinkGrid";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, localizeHref } from "@/i18n/config";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/service",
    title: `${dictionary.nav[1].subLabel} | ${dictionary.site.name}`,
    description: dictionary.home.quick.description,
    dictionary,
  });
}

export default async function ServicePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);

  return (
    <>
      <JsonLd data={pageGraph({ locale, path: "/service", name: dictionary.nav[1].subLabel, homeName: dictionary.site.name, crumbs: [{ name: dictionary.nav[1].subLabel, path: "/service" }] })} />
      <PageHero
        heading={dictionary.home.quick.heading}
        description={dictionary.home.quick.description}
      />
      <Section tone="base">
        <Container>
          <QuickLinkGrid
            items={dictionary.categories.map((category) => ({
              href: localizeHref(locale, category.href),
              title: category.name,
              note: category.description,
            }))}
          />
        </Container>
      </Section>
    </>
  );
}

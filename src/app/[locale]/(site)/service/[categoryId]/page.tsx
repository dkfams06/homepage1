import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InquiryButton } from "@/components/ui/InquiryButton";
import { Container, Section } from "@/components/ui/Section";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { JsonLd } from "@/components/JsonLd";
import { categoryIds, pageGraph, pageMetadata, schemaIds } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; categoryId: string }> };

export function generateStaticParams() {
  return categoryIds.map((categoryId) => ({ categoryId }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, categoryId } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  const path = `/service/${categoryId}`;
  const category = dictionary.categories.find((item) => item.id === categoryId);
  if (!category) return {};
  return pageMetadata({ locale, path, title: `${category.name} | ${dictionary.site.name}`, description: category.description, dictionary });
}

export default async function CategoryPage({ params }: Props) {
  const { locale, categoryId } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);

  const path = `/service/${categoryId}`;
  const serviceCrumb = { name: dictionary.nav[1].subLabel, path: "/service" };

  const category = dictionary.categories.find((item) => item.id === categoryId);
  if (!category) notFound();

  return (
    <Section tone="alt" className="pt-32 md:pt-40">
      <JsonLd data={pageGraph({
        locale,
        path,
        type: "MedicalWebPage",
        name: category.name,
        description: category.description,
        homeName: dictionary.site.name,
        crumbs: [serviceCrumb, { name: category.name, path }],
        extra: { specialty: "https://schema.org/PlasticSurgery", publisher: { "@id": schemaIds.organization } },
      })} />
      <Container className="flex max-w-3xl flex-col gap-7">
        <div className="flex flex-col gap-4">
          <h1 className="text-display3 sm:text-display2">{category.name}</h1>
          {category.lead ? <h2 className="text-title3 text-brand">{category.lead}</h2> : null}
          <p className="max-w-[50ch] text-body1-reading text-ink-muted">{category.description}</p>
        </div>
        {category.concerns.length ? (
          <div className="border-t border-line pt-7">
            <h3 className="text-label1 font-semibold">{dictionary.ui.services.concerns}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.concerns.map((concern) => (
                <li key={concern} className="border border-line-strong bg-bg px-4 py-2 text-label1 text-ink-muted">
                  {concern}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <InquiryButton variant="primary" className="self-start">
          {dictionary.home.inquire.primaryCta.label}
        </InquiryButton>
      </Container>
    </Section>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { AssetImage } from "@/components/ui/AssetImage";
import { InquiryButton } from "@/components/ui/InquiryButton";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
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
  if (categoryId === "cases") {
    return pageMetadata({
      locale,
      path,
      title: `${dictionary.home.beforeAfter.heading} | ${dictionary.site.name}`,
      description: dictionary.home.beforeAfter.description,
      dictionary,
    });
  }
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

  if (categoryId === "cases") {
    return (
      <>
        <JsonLd data={pageGraph({
          locale,
          path,
          name: dictionary.home.beforeAfter.heading,
          homeName: dictionary.site.name,
          crumbs: [serviceCrumb, { name: dictionary.home.beforeAfter.heading, path }],
        })} />
        <section className="bg-bg-alt pt-32 pb-8 md:pt-40 md:pb-12">
          <Container>
            <h1 className="mt-5 max-w-3xl text-display3 font-bold text-balance sm:text-display2">
              {dictionary.home.beforeAfter.heading}
            </h1>
          </Container>
        </section>
        <BeforeAfterSection
          content={dictionary.home.beforeAfter}
          locale={locale}
          ui={dictionary.ui.beforeAfter}
        />
      </>
    );
  }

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
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(320px,0.78fr)_minmax(0,1fr)] lg:gap-24">
          <Reveal>
            <AssetImage
              src={category.image}
              alt={`${category.name} ${dictionary.ui.services.imageSuffix}`}
              ratio="3/4"
              sizes="(min-width: 1024px) 38vw, 100vw"
              priority
            />
          </Reveal>
          <Reveal delay={100} className="flex flex-col gap-7">
            <div className="flex flex-col gap-4">
              <h1 className="text-display3 font-bold sm:text-display2">{category.name}</h1>
              <h2 className="text-title3 text-brand">{category.lead}</h2>
              <p className="max-w-[50ch] text-body2-reading text-ink-muted">{category.description}</p>
            </div>
            <div className="border-t border-line pt-7">
              <h3 className="text-label1 font-medium">{dictionary.ui.services.concerns}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.concerns.map((concern) => (
                  <li key={concern} className="border border-line-strong/60 bg-bg px-4 py-2 text-label1 text-ink-muted">
                    {concern}
                  </li>
                ))}
              </ul>
            </div>
            <InquiryButton variant="primary" className="self-start">
              {dictionary.home.inquire.primaryCta.label}
            </InquiryButton>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DoctorCard } from "@/components/ui/DoctorCard";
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
    path: "/about/doctors",
    title: `${dictionary.home.team.heading} | ${dictionary.site.name}`,
    description: dictionary.home.team.description,
    dictionary,
  });
}

export default async function DoctorsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);

  return (
    <>
      <JsonLd data={pageGraph({
        locale,
        path: "/about/doctors",
        name: dictionary.home.team.heading,
        homeName: dictionary.site.name,
        crumbs: [
          { name: dictionary.nav[0].subLabel, path: "/about" },
          { name: dictionary.home.team.heading, path: "/about/doctors" },
        ],
      })} />
      <PageHero
        heading={dictionary.home.team.heading}
        description={dictionary.home.team.description}
      />
      <Section tone="base">
        <Container>
          <ul className="grid gap-6 md:grid-cols-3">
            {dictionary.doctors.map((doctor, index) => {
              const card = dictionary.clinic.doctors[index];
              return (
                <li key={doctor.id}>
                  <Link href={localizeHref(locale, doctor.href)} className="block h-full transition-colors hover:text-brand">
                    <DoctorCard {...card} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>
    </>
  );
}

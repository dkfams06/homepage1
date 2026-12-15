import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AssetImage } from "@/components/ui/AssetImage";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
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
          <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {dictionary.doctors.map((doctor, index) => (
              <Reveal as="li" key={doctor.id} delay={index * 100}>
                <Link href={localizeHref(locale, doctor.href)} className="group flex flex-col gap-5">
                  <AssetImage
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    ratio="3/4"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.02]"
                  />
                  <div className="flex flex-col gap-3">
                    <h2 className="text-title3 transition-colors group-hover:text-brand">{doctor.name}</h2>
                    <p className="text-label1 text-ink-muted">{doctor.role}</p>
                    <ul className="flex flex-wrap gap-2">
                      {doctor.specialties.map((specialty) => (
                        <li key={specialty} className="border border-line-strong/50 px-3 py-1.5 text-caption1 text-ink-muted">
                          {specialty}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}

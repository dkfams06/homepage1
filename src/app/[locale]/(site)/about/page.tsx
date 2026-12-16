import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationHours } from "@/components/sections/LocationHours";
import { ClinicEssentials } from "@/components/sections/ClinicEssentials";
import { DoctorDetails } from "@/components/DoctorDetails";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { chiefDoctorId } from "@/content/medical-team";
import { getDictionary } from "@/i18n/dictionaries";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, pageMetadata } from "@/lib/seo";
import { isLocale } from "@/i18n/config";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/about",
    title: `${dictionary.aboutMedical.heading} | ${dictionary.site.name}`,
    description: dictionary.aboutMedical.description,
    dictionary,
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const content = dictionary.aboutMedical;
  const chief = dictionary.doctors.find(doctor => doctor.id === chiefDoctorId);
  if (!chief) notFound();
  const team = dictionary.doctors.filter(doctor => doctor.id !== chiefDoctorId);

  return (
    <>
      <JsonLd data={pageGraph({ locale, path: "/about", name: content.heading, homeName: dictionary.site.name, crumbs: [{ name: dictionary.nav[0].subLabel, path: "/about" }] })} />
      <PageHero heading={content.heading} description={content.description} />
      <Section id="chief-doctor">
        <Container>
          <p className="mb-6 text-label1 font-semibold text-brand">{content.chief}</p>
          <DoctorDetails doctor={chief} content={content} />
        </Container>
      </Section>
      <Section id="affiliated-doctors" tone="alt">
        <Container className="flex flex-col gap-12">
          <SectionHeading label={dictionary.uiParts.labels.doctors} heading={content.team} />
          <ul className="grid gap-16 lg:grid-cols-2">
            {team.map((doctor) => (
              <li key={doctor.id}>
                <DoctorDetails doctor={doctor} content={content} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <ClinicEssentials content={dictionary.clinicEssentials} faqLabel={dictionary.faq.linkLabel} locale={locale} />
      <LocationHours content={dictionary.home.location} clinic={dictionary.clinic} label={dictionary.uiParts.labels.location} />
    </>
  );
}

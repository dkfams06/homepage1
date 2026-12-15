import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactUs } from "@/components/sections/ContactUs";
import { ClinicEssentials } from "@/components/sections/ClinicEssentials";
import { DoctorDetails } from "@/components/DoctorDetails";
import { DoctorProfileDialog } from "@/components/DoctorProfileDialog";
import { AssetImage } from "@/components/ui/AssetImage";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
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
      <Section id="chief-doctor" className="pt-32 md:pt-40 lg:pt-44">
        <Container>
          <Reveal className="mb-12 md:mb-16">
            <h1 className="mt-5 text-display3 sm:text-display2 lg:text-display1">{content.heading}</h1>
            <p className="mt-5 max-w-[55ch] text-label1 text-ink-muted">{content.description}</p>
          </Reveal>
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <AssetImage src={chief.image} alt={chief.imageAlt} ratio="3/4" sizes="(min-width: 1024px) 40vw, 100vw" priority />
              <p className="mt-4 border-l-2 border-line-strong pl-4 text-caption1 text-ink-muted">{content.notice}</p>
            </Reveal>
            <Reveal delay={100}>
              <p className="mb-6 text-label1 text-brand">{content.chief}</p>
              <DoctorDetails doctor={chief} content={content} />
            </Reveal>
          </div>
        </Container>
      </Section>
      <Section id="affiliated-doctors" tone="alt">
        <Container>
          <SectionHeading heading={content.team} description={content.teamDescription} />
          <p className="mt-6 max-w-[75ch] text-caption1 text-ink-muted">{content.notice}</p>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:gap-14">
            {team.map((doctor, index) => (
              <Reveal as="li" key={doctor.id} delay={index * 100}>
                <DoctorProfileDialog name={doctor.name} detailsLabel={content.details} closeLabel={content.close}
                  card={<>
                    <AssetImage src={doctor.image} alt={doctor.imageAlt} ratio="4/5" sizes="(min-width: 640px) 45vw, 100vw" />
                    <span className="mt-6 block text-title3 group-hover:text-brand">{doctor.name}</span>
                    <span className="mt-2 block text-label1 text-ink-muted">{doctor.role}</span>
                  </>}>
                  <div className="grid items-start gap-8 md:grid-cols-[0.7fr_1fr]">
                    <div>
                      <AssetImage src={doctor.image} alt={doctor.imageAlt} ratio="3/4" sizes="(min-width: 768px) 35vw, 90vw" />
                      <p className="mt-4 text-caption1 text-ink-muted">{content.notice}</p>
                    </div>
                    <DoctorDetails doctor={doctor} content={content} />
                  </div>
                </DoctorProfileDialog>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>
      <ClinicEssentials content={dictionary.clinicEssentials} faqLabel={dictionary.faq.linkLabel} locale={locale} />
      <ContactUs content={dictionary.contact} site={dictionary.site} ui={dictionary.ui.location} />
    </>
  );
}

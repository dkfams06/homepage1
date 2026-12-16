import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, localizeHref } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { CtaLink } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Form";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { FeatureList } from "@/components/ui/FeatureList";
import { InfoTable } from "@/components/ui/InfoTable";
import { IconRail } from "@/components/ui/IconRail";
import { Slider } from "@/components/ui/Slider";
import { NoticePopup } from "@/components/ui/NoticePopup";
import { FiClock, FiMapPin, FiMessageSquare } from "@/components/ui/icons";

type Props = { params: Promise<{ locale: string }> };

const colorTokens = [
  ["bg", "bg-bg"], ["bg-alt", "bg-bg-alt"], ["surface", "bg-surface"], ["ink", "bg-ink"],
  ["ink-muted", "bg-ink-muted"], ["ink-subtle", "bg-ink-subtle"], ["line", "bg-line"], ["line-strong", "bg-line-strong"],
  ["brand", "bg-brand"], ["brand-strong", "bg-brand-strong"], ["brand-tint", "bg-brand-tint"], ["deep", "bg-deep"],
  ["negative", "bg-negative"], ["positive", "bg-positive"],
] as const;

const typeTokens = [
  ["display2", "text-display2"], ["title2", "text-title2"], ["title3", "text-title3"], ["heading1", "text-heading1"],
  ["headline1", "text-headline1"], ["body1", "text-body1"], ["body2", "text-body2"], ["label1", "text-label1"], ["caption1", "text-caption1"],
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDictionary(locale);
  // 제작용 견본 페이지라 검색에 노출하지 않는다.
  return pageMetadata({
    locale,
    path: "/design-system",
    title: `${d.designSystem.title} | ${d.site.name}`,
    description: d.designSystem.description,
    dictionary: d,
    robots: { index: false, follow: false },
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDictionary(locale);
  const ds = d.designSystem;
  const parts = d.uiParts;
  const clinic = d.clinic;
  const slideImages = ["/images/blog-3.jpg", "/images/blog-2.jpg"];

  return (
    <>
      <Slider
        labels={parts.slider}
        slides={ds.slides.map((slide, i) => ({ ...slide, src: slideImages[i] }))}
      />

      <Section>
        <Container className="flex flex-col gap-12">
          <SectionHeading label="Design System" heading={ds.title} description={ds.description} />
          <div className="flex flex-col gap-4">
            <h3 className="text-heading2">{ds.colors}</h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {colorTokens.map(([name, className]) => (
                <li key={name} className="flex flex-col gap-2">
                  <span className={`block h-16 border border-line ${className}`} />
                  <code className="text-caption1 text-ink-muted">{name}</code>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-heading2">{ds.type}</h3>
            <ul className="flex flex-col border-t border-line">
              {typeTokens.map(([name, className]) => (
                <li key={name} className="flex items-baseline gap-6 border-b border-line py-3">
                  <code className="w-24 shrink-0 text-caption1 text-ink-muted">{name}</code>
                  <span className={className}>{clinic.features[0].title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-heading2">{ds.buttons}</h3>
            <div className="flex flex-wrap items-center gap-4">
              <CtaLink href={localizeHref(locale, "/inquire")} variant="primary">{parts.rail.inquiry}</CtaLink>
              <CtaLink href="#location" variant="secondary">{clinic.hoursTitle}</CtaLink>
              <CtaLink href="#doctors" variant="quiet">{parts.labels.doctors}</CtaLink>
            </div>
            <div className="max-w-md">
              <TextField id="ds-sample" label={d.contact.phone} placeholder="02-000-0000" />
            </div>
          </div>
        </Container>
      </Section>

      <Section id="doctors" tone="alt">
        <Container className="flex flex-col gap-12">
          <SectionHeading label={parts.labels.doctors} heading={clinic.doctors[0].specialty} />
          <ul className="grid gap-6 md:grid-cols-3">
            {clinic.doctors.map((doctor) => (
              <li key={doctor.name}>
                <DoctorCard {...doctor} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container className="flex flex-col gap-12">
          <SectionHeading label={parts.labels.features} heading={clinic.features[0].title} />
          <FeatureList items={clinic.features} />
        </Container>
      </Section>

      <Section tone="deep">
        <Container className="flex flex-col gap-12">
          <SectionHeading label={parts.labels.safety} heading={clinic.safety[0].title} onDeep />
          <FeatureList items={clinic.safety} onDeep />
        </Container>
      </Section>

      <Section>
        <Container className="flex flex-col gap-12">
          <SectionHeading label={parts.labels.process} heading={clinic.followUp[3].body} />
          <FeatureList items={clinic.followUp} ordered columns={2} />
        </Container>
      </Section>

      <Section id="location" tone="alt">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionHeading label={parts.labels.location} heading={clinic.hoursTitle} />
            <InfoTable rows={clinic.hours} />
          </div>
          <InfoTable rows={clinic.location} className="lg:mt-32" />
        </Container>
      </Section>

      <IconRail
        label={parts.rail.label}
        items={[
          { key: "inquiry", label: parts.rail.inquiry, href: localizeHref(locale, "/inquire"), icon: FiMessageSquare },
          { key: "hours", label: parts.rail.hours, href: "#location", icon: FiClock },
          { key: "map", label: parts.rail.map, href: "#location", icon: FiMapPin },
        ]}
      />
      <NoticePopup id="ds-sample-notice" {...ds.sampleNotice} labels={parts.notice} />
    </>
  );
}

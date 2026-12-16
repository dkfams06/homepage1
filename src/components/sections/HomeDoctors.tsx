import { CtaLink } from "@/components/ui/Button";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { localizeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** 의료진 — 실제 촬영본이 없으므로 사진 없는 카드로 보여준다. */
export function HomeDoctors({
  content,
  doctors,
  label,
  locale,
}: {
  content: Dictionary["home"]["doctors"];
  doctors: Dictionary["clinic"]["doctors"];
  label: string;
  locale: Locale;
}) {
  return (
    <Section id="doctors" tone="alt">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading label={label} heading={content.heading} description={content.description} />
          <CtaLink href={localizeHref(locale, "/about/doctors")} variant="quiet">{content.more}</CtaLink>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {doctors.map((doctor) => (
            <li key={doctor.name}>
              <DoctorCard {...doctor} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

import { FeatureList } from "@/components/ui/FeatureList";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import type { Dictionary } from "@/i18n/dictionaries";

/** 병원 특징 — 진료 방식과 수술 후 경과 진료 일정. */
export function HomeFeatures({
  content,
  clinic,
  label,
}: {
  content: Dictionary["home"]["features"];
  clinic: Dictionary["clinic"];
  label: string;
}) {
  return (
    <Section id="features">
      <Container className="flex flex-col gap-10">
        <SectionHeading label={label} heading={content.heading} />
        <FeatureList items={clinic.features} />
        <div className="flex flex-col gap-6 pt-6">
          <h3 className="text-heading1">{content.followUpHeading}</h3>
          <FeatureList items={clinic.followUp} ordered columns={2} />
        </div>
      </Container>
    </Section>
  );
}

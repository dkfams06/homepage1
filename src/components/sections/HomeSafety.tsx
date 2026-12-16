import { FeatureList } from "@/components/ui/FeatureList";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import type { Dictionary } from "@/i18n/dictionaries";

/** 안전 시스템 — 수술실 장비와 마취 관리. 홈의 짙은(deep) 섹션. */
export function HomeSafety({
  content,
  items,
  label,
}: {
  content: Dictionary["home"]["safety"];
  items: Dictionary["clinic"]["safety"];
  label: string;
}) {
  return (
    <Section id="safety" tone="deep">
      <Container className="flex flex-col gap-10">
        <SectionHeading label={label} heading={content.heading} description={content.description} onDeep />
        <FeatureList items={items} onDeep />
      </Container>
    </Section>
  );
}

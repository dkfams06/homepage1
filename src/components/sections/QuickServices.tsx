import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { QuickLinkGrid } from "@/components/ui/QuickLinkGrid";
import { localizeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** 진료 바로가기 — 부위별 진료 안내 페이지로 보낸다. */
export function QuickServices({
  content,
  categories,
  label,
  locale,
}: {
  content: Dictionary["home"]["quick"];
  categories: Dictionary["categories"];
  label: string;
  locale: Locale;
}) {
  const notes = content.notes as Record<string, string>;
  return (
    <Section id="services">
      <Container className="flex flex-col gap-10">
        <SectionHeading label={label} heading={content.heading} description={content.description} />
        <QuickLinkGrid
          items={categories.map((category) => ({
            href: localizeHref(locale, category.href),
            title: category.name,
            note: notes[category.id] || undefined,
          }))}
        />
      </Container>
    </Section>
  );
}

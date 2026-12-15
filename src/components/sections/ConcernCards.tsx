import { CtaLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

/**
 * 고민 선택 카드 — references/design-system.md "ConcernCards"
 * 사용자가 실제로 하는 말로 고민을 보여주고, 고르면 해당 진료 페이지로 이어진다.
 */
export function ConcernCards({
  content,
  categories,
  ui,
  locale,
}: {
  content: Dictionary["home"]["services"];
  categories: Dictionary["categories"];
  ui: Dictionary["ui"]["services"];
  locale: Locale;
}) {
  return (
    <Section id="services" tone="alt">
      <Container>
        <SectionHeading heading={content.heading} description={content.description} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id} className="flex flex-col gap-6 border border-line bg-surface p-7 md:p-8">
              <div className="flex flex-col gap-3">
                <h3 className="text-label1 text-ink-muted">{category.name}</h3>
                <p className="text-heading1 text-ink">{category.quote}</p>
              </div>
              <ul aria-label={ui.concerns} className="flex flex-wrap gap-2">
                {category.concerns.map((concern) => (
                  <li key={concern} className="border border-line-strong/60 px-3 py-1.5 text-caption1 text-ink-muted">
                    {concern}
                  </li>
                ))}
              </ul>
              <CtaLink href={category.href} locale={locale} variant="quiet" className="mt-auto self-start">
                {category.name} {ui.detailsSuffix}
              </CtaLink>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

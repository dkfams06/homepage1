import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * 후기 및 신뢰 정보 — MAIN_PAGE_PLAN.md §6.9
 * 수치는 산정 기준을 함께 표기한다.
 */
export function TrustSection({
  content,
  facts,
  reviews,
}: {
  content: Dictionary["home"]["trust"];
  facts: Dictionary["trustFacts"];
  reviews: Dictionary["reviews"];
}) {
  return (
    <Section id="trust" tone="base">
      <Container>
        <SectionHeading
          heading={content.heading}
          description={content.description}
          align="center"
          className="mx-auto max-w-[46ch]"
        />

        <dl className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 md:mt-18 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <Reveal
              key={fact.label}
              delay={index * 80}
              className="flex flex-col items-center gap-2 bg-bg px-6 py-9 text-center"
            >
              <dt className="text-label2 text-ink-muted">{fact.label}</dt>
              <dd className="text-display3 text-brand">{fact.value}</dd>
              <p className="text-caption2 text-ink-muted/70">{fact.basis}</p>
            </Reveal>
          ))}
        </dl>

        <ul className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal
              as="li"
              key={review.id}
              delay={index * 90}
              className="flex flex-col justify-between gap-6 border border-line bg-surface p-8"
            >
              <blockquote className="text-headline2">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <footer className="flex items-center gap-3 text-label2 text-ink-muted">
                <span aria-hidden="true" className="block h-px w-6 bg-line-strong" />
                <span>
                  {review.author} · {review.meta}
                </span>
              </footer>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={140}>
          <p className="mt-8 text-center text-caption1 text-ink-muted/75">
            {content.notice}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

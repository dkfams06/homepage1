import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

/** 병원의 차별점 — MAIN_PAGE_PLAN.md §6.7 */
export function Differences({ content }: { content: Dictionary["home"]["differences"] }) {
  return (
    <Section id="differences" tone="base">
      <Container>
        <SectionHeading
          heading={content.heading}
          align="center"
          className="mx-auto max-w-[36ch]"
        />

        <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 md:mt-20">
          {content.items.map((item) => (
            <Reveal
              as="li"
              key={item.title}
              className="flex flex-col gap-3 bg-bg p-8 md:p-10"
            >
              <h3 className="text-heading2">{item.title}</h3>
              <p className="text-label1-reading text-ink-muted">{item.description}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={160}>
          <p className="mt-8 text-label2 text-ink-muted/80">
            {content.notice}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

import Link from "next/link";
import { Container, Section } from "@/components/ui/Section";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export function LegalPage({ locale, content, kind }: { locale: Locale; content: Dictionary["legal"]; kind: "privacy" | "terms" }) {
  const policy = content[kind];
  return (
    <Section className="min-h-[75svh] pt-32 md:pt-40">
      <Container>
        <div className="max-w-3xl">
          <p className="mb-5 text-label1 text-brand">{content.notice}</p>
          <h1 className="text-title2 md:text-display2">{policy.title}</h1>
          <p className="mt-8 border-l-2 border-brand bg-bg-alt p-6 text-body1-reading">{policy.body}</p>
          <h2 className="mt-10 text-heading2">{content.reviewTitle}</h2>
          <p className="mt-4 text-label1-reading text-ink-muted">{policy.review}</p>
          <Link href={`/${locale}`} className="mt-10 inline-block border-b border-brand pb-1 text-label1 text-brand">{content.home}</Link>
        </div>
      </Container>
    </Section>
  );
}

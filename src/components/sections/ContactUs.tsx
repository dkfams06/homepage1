import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { ContactChannels } from "@/components/ContactChannels";
import { contactDetails } from "@/content/contact";
import type { Dictionary } from "@/i18n/dictionaries";
import { InquiryButton } from "@/components/ui/InquiryButton";

/** 연락처 — 확인된 정보만 보여주고 비어 있는 항목은 숨긴다. */
export function ContactUs({ content, site, ui }: { content: Dictionary["contact"]; site: Dictionary["site"]; ui: Dictionary["ui"]["location"] }) {
  const details = [
    { label: content.representative, value: contactDetails.representative },
    { label: content.address, value: [site.address, site.addressDetail].filter(Boolean).join(" ") },
    { label: content.phone, value: site.phone, href: site.phoneHref },
    { label: content.email, value: contactDetails.email, href: contactDetails.email ? `mailto:${contactDetails.email}` : "" },
  ].filter((row) => row.value);
  const hours = site.hours.filter((entry) => entry.time);
  const transit = site.transit.filter(Boolean);
  const visit = [
    { label: ui.hours, lines: hours.map((entry) => `${entry.day} ${entry.time}`) },
    { label: ui.transit, lines: transit },
    { label: ui.parking, lines: [site.parking, site.landmark].filter(Boolean) },
  ].filter((group) => group.lines.length);
  const hasChannels = Object.values(contactDetails.channels).some(Boolean);

  return (
    <div id="location">
    <Section id="contact" tone="surface">
      <Container>
        <SectionHeading heading={content.heading} description={content.description} className="mb-12" />
        <div className={contactDetails.mapEmbedUrl ? "grid gap-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-14" : "max-w-2xl"}>
          {contactDetails.mapEmbedUrl ? (
            <div className="relative min-h-80 overflow-hidden border border-line bg-bg-alt">
              <iframe src={contactDetails.mapEmbedUrl} title={content.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" allowFullScreen />
            </div>
          ) : null}
          <div className="flex flex-col justify-center">
            <p className="text-title3">{site.name}</p>
            {details.length ? (
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {details.map((row) => (
                  <div key={row.label} className="grid gap-2 py-5">
                    <dt className="text-caption1 text-ink-muted">{row.label}</dt>
                    <dd className="text-label1-reading break-words">{row.href ? <a href={row.href} className="hover:text-brand">{row.value}</a> : row.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {hasChannels ? (
              <>
                <p className="mt-7 mb-4 text-caption1 text-ink-muted">{content.channelsLabel}</p>
                <ContactChannels content={content} />
              </>
            ) : null}
          </div>
        </div>
        {visit.length ? (
          <dl className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
            {visit.map((group) => (
              <div key={group.label}>
                <dt className="mb-4 text-headline1">{group.label}</dt>
                <dd><ul className="space-y-2 text-label1-reading text-ink-muted">{group.lines.map((line) => <li key={line}>{line}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="mt-8"><InquiryButton variant="primary">{ui.consult}</InquiryButton></div>
      </Container>
    </Section>
    </div>
  );
}

import { FaMapMarkerAlt } from "react-icons/fa";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { ContactChannels } from "@/components/ContactChannels";
import { contactDetails } from "@/content/contact";
import type { Dictionary } from "@/i18n/dictionaries";
import { InquiryButton } from "@/components/ui/InquiryButton";

export function ContactUs({ content, site, ui }: { content: Dictionary["contact"]; site: Dictionary["site"]; ui: Dictionary["ui"]["location"] }) {
  const details = [
    [content.representative, contactDetails.representative || content.pending],
    [content.address, site.address],
    [content.phone, site.phone],
    [content.email, contactDetails.email || content.pending],
    [content.responseLabel, content.responseTime],
  ];
  return (
    <div id="location">
    <Section id="contact" tone="surface">
      <Container>
        <SectionHeading heading={content.heading} description={content.description} className="mb-12" />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-14">
          <div className="relative min-h-80 overflow-hidden border border-line bg-bg-alt lg:min-h-[460px]">
            {contactDetails.mapEmbedUrl ? (
              <iframe src={contactDetails.mapEmbedUrl} title={content.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" allowFullScreen />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8 text-center">
                <span className="flex size-16 items-center justify-center rounded-full border border-line-strong text-brand"><FaMapMarkerAlt size={23} aria-hidden="true" /></span>
                <p className="text-heading2">{content.mapPending}</p>
                <p className="max-w-72 text-label1-reading text-ink-muted">{content.mapNotice}</p>
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center">
            <p className="mb-6 text-title3">{site.nameEn}</p>
            <dl className="divide-y divide-line border-y border-line">
              {details.map(([label, value]) => (
                <div key={label} className="grid gap-2 py-5">
                  <dt className="text-caption1 text-ink-muted">{label}</dt>
                  <dd className="text-label1-reading break-words">{label === content.email && contactDetails.email ? <a href={`mailto:${contactDetails.email}`} className="hover:text-brand">{value}</a> : value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 mb-4 text-caption1 text-ink-muted">{content.channelsLabel}</p>
            <ContactChannels content={content} />
          </div>
        </div>
        <dl className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
          <div>
            <dt className="mb-4 text-headline1">{ui.hours}</dt>
            <dd><ul className="space-y-2 text-label1-reading text-ink-muted">
              {site.hours.map((entry) => <li key={entry.day} className="flex flex-wrap justify-between gap-x-4"><span>{entry.day}</span><span>{entry.time}</span></li>)}
            </ul></dd>
          </div>
          <div>
            <dt className="mb-4 text-headline1">{ui.transit}</dt>
            <dd className="space-y-3 text-label1-reading text-ink-muted">
              <p>{site.addressDetail}</p>
              <ul className="space-y-2">{site.transit.map((line, index) => <li key={index}>{line}</li>)}</ul>
            </dd>
          </div>
          <div>
            <dt className="mb-4 text-headline1">{ui.parking}</dt>
            <dd className="space-y-3 text-label1-reading text-ink-muted"><p>{site.parking}</p><p>{site.landmark}</p></dd>
          </div>
        </dl>
        <div className="mt-8"><InquiryButton variant="primary">{ui.consult}</InquiryButton></div>
      </Container>
    </Section>
    </div>
  );
}

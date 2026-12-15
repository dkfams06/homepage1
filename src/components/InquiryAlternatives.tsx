import { AvailableLink } from "@/components/ui/AvailableLink";
import { ContactChannels } from "@/components/ContactChannels";
import { contactDetails } from "@/content/contact";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * 온라인 접수가 열리기 전까지의 대체 상담 경로 — FEATURE_ROADMAP.md §4.2 (F-02)
 * 확정된 전화·채널이 하나도 없으면 블록 전체를 숨긴다.
 */
export function InquiryAlternatives({
  availability,
  contact,
  site,
  className = "",
}: {
  availability: Dictionary["inquiryAvailability"];
  contact: Dictionary["contact"];
  site: Dictionary["site"];
  className?: string;
}) {
  if (!Object.values(contactDetails.channels).some(Boolean)) return null;
  return (
    <div className={`flex flex-col gap-5 border border-line bg-bg p-6 ${className}`}>
      <div className="flex flex-col gap-2">
        <p className="text-headline1">{availability.alternativeTitle}</p>
        <p className="text-label2 text-ink-muted">{availability.alternativeBody}</p>
      </div>
      <AvailableLink
        href={site.phoneHref}
        className="text-title3 text-brand underline-offset-4 transition-colors hover:text-brand-strong hover:underline"
      >
        {site.phone}
      </AvailableLink>
      <ContactChannels content={contact} />
    </div>
  );
}

import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { InfoTable } from "@/components/ui/InfoTable";
import { InquiryButton } from "@/components/ui/InquiryButton";
import type { Dictionary } from "@/i18n/dictionaries";

/** 진료시간과 오시는 길. 홈, 병원 소개, 상담 문의 페이지에서 같이 쓴다. */
export function LocationHours({
  content,
  clinic,
  label,
}: {
  content: Dictionary["home"]["location"];
  clinic: Dictionary["clinic"];
  label: string;
}) {
  return (
    <Section id="location" tone="alt">
      <Container className="flex flex-col gap-10">
        <SectionHeading label={label} heading={content.heading} description={content.description} />
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col gap-4">
            <h3 className="text-headline1">{clinic.hoursTitle}</h3>
            <InfoTable rows={clinic.hours} />
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-headline1">{content.addressTitle}</h3>
            <InfoTable rows={clinic.location} />
          </div>
        </div>
        <div>
          <InquiryButton>{content.consult}</InquiryButton>
        </div>
      </Container>
    </Section>
  );
}

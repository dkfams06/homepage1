import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DoctorDetails } from "@/components/DoctorDetails";
import { InquiryButton } from "@/components/ui/InquiryButton";
import { Container, Section } from "@/components/ui/Section";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { JsonLd } from "@/components/JsonLd";
import { doctorIds, pageGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; doctorId: string }> };

export function generateStaticParams() {
  return doctorIds.map((doctorId) => ({ doctorId }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, doctorId } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  const doctor = dictionary.doctors.find((item) => item.id === doctorId);
  if (!doctor) return {};
  return pageMetadata({
    locale,
    path: `/about/doctors/${doctorId}`,
    title: `${doctor.name} | ${dictionary.site.name}`,
    // 세 프로필의 안내 문구가 같아 이름·역할을 앞에 붙여 페이지별로 구분한다.
    description: `${doctor.name} · ${doctor.role}. ${doctor.philosophy}`,
    dictionary,
  });
}

export default async function DoctorPage({ params }: Props) {
  const { locale, doctorId } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const doctor = dictionary.doctors.find((item) => item.id === doctorId);
  if (!doctor) notFound();

  // 가상 인물이므로 Physician 구조화 데이터는 넣지 않는다(실제 의료진 확정 후 추가).
  return (
    <Section tone="alt" className="pt-32 md:pt-40">
      <JsonLd data={pageGraph({
        locale,
        path: `/about/doctors/${doctorId}`,
        name: doctor.name,
        homeName: dictionary.site.name,
        crumbs: [
          { name: dictionary.nav[0].subLabel, path: "/about" },
          { name: dictionary.home.team.heading, path: "/about/doctors" },
          { name: doctor.name, path: `/about/doctors/${doctorId}` },
        ],
      })} />
      <Container className="flex flex-col gap-10">
        <DoctorDetails doctor={doctor} content={dictionary.aboutMedical} headingLevel={1} />
        <InquiryButton variant="primary" className="self-start">
          {dictionary.home.inquire.primaryCta.label}
        </InquiryButton>
      </Container>
    </Section>
  );
}

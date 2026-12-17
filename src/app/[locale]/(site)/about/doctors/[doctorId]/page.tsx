import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DoctorDetail } from "@/components/dg/DoctorDetail";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, localizeHref } from "@/i18n/config";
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
  const doctor = dictionary.dg.doctors.find((item) => item.id === doctorId);
  if (!doctor) return {};
  return pageMetadata({
    locale,
    path: `/about/doctors/${doctorId}`,
    title: `${doctor.name} | ${dictionary.site.name}`,
    description: `${doctor.role} ${doctor.name} · ${doctor.credential}. ${doctor.intro[0]}`,
    dictionary,
  });
}

/** 의사 한 명의 프로필. 의료진 페이지와 같은 블록을 쓴다. */
export default async function DoctorPage({ params }: Props) {
  const { locale, doctorId } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const { dg } = dictionary;
  const doctor = dg.doctors.find((item) => item.id === doctorId);
  if (!doctor) notFound();

  return (
    <>
      <JsonLd data={pageGraph({
        locale,
        path: `/about/doctors/${doctorId}`,
        name: doctor.name,
        homeName: dictionary.site.name,
        crumbs: [
          { name: dg.labels.doctors, path: "/about/doctors" },
          { name: doctor.name, path: `/about/doctors/${doctorId}` },
        ],
      })} />
      <div className="page-head">
        <div className="container">
          <ol className="breadcrumb">
            <li><Link href={localizeHref(locale, "/")}>{dg.labels.home}</Link></li>
            <li><Link href={localizeHref(locale, "/about/doctors")}>{dg.labels.doctors}</Link></li>
            <li aria-current="page">{doctor.name}</li>
          </ol>
        </div>
      </div>
      <div className="section" style={{ paddingTop: 80 }}>
        <div className="container">
          <DoctorDetail doctor={doctor} page={dg.doctorsPage} aiExample={dg.labels.aiExample} as="h1" />
        </div>
      </div>
    </>
  );
}

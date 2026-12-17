import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DoctorDetail } from "@/components/dg/DoctorDetail";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, localizeHref } from "@/i18n/config";
import { pageGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/about/doctors",
    title: `${dictionary.dg.labels.doctors} | ${dictionary.site.name}`,
    description: dictionary.dg.doctorsPage.lead,
    dictionary,
  });
}

/** 의료진 페이지. 레퍼런스 docs/reference/damgyeol/doctors.html 과 같은 구성이다. */
export default async function DoctorsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const { dg } = dictionary;

  return (
    <>
      <JsonLd data={pageGraph({
        locale,
        path: "/about/doctors",
        name: dg.labels.doctors,
        homeName: dictionary.site.name,
        crumbs: [{ name: dg.labels.doctors, path: "/about/doctors" }],
      })} />
      <div className="page-head">
        <div className="container">
          <ol className="breadcrumb">
            <li><Link href={localizeHref(locale, "/")}>{dg.labels.home}</Link></li>
            <li aria-current="page">{dg.labels.doctors}</li>
          </ol>
          <h1>{dg.doctorsPage.title}</h1>
          <p className="lead">{dg.doctorsPage.lead}</p>
        </div>
      </div>
      <div className="section" style={{ paddingTop: 80 }}>
        <div className="container">
          {dg.doctors.map((doctor) => (
            <DoctorDetail key={doctor.id} doctor={doctor} page={dg.doctorsPage} aiExample={dg.labels.aiExample} />
          ))}
        </div>
      </div>
    </>
  );
}

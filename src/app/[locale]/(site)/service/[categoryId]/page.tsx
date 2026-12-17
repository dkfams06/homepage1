import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/dg/Faq";
import { Img } from "@/components/dg/Img";
import { Rich } from "@/components/dg/Rich";
import { Toc } from "@/components/dg/Toc";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { isLocale, localizeHref, type Locale } from "@/i18n/config";
import { categoryIds, pageGraph, pageMetadata, schemaIds } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; categoryId: string }> };

export function generateStaticParams() {
  return categoryIds.map((categoryId) => ({ categoryId }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, categoryId } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  const category = dictionary.categories.find((item) => item.id === categoryId);
  if (!category) return {};
  const eye = categoryId === "eye-revision";
  return pageMetadata({
    locale,
    path: `/service/${categoryId}`,
    title: `${eye ? dictionary.dg.eye.title : category.name} | ${dictionary.site.name}`,
    description: eye ? dictionary.dg.eye.lead : category.description,
    dictionary,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { locale, categoryId } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const category = dictionary.categories.find((item) => item.id === categoryId);
  if (!category) notFound();
  const path = `/service/${categoryId}`;

  const jsonLd = pageGraph({
    locale,
    path,
    type: "MedicalWebPage",
    name: categoryId === "eye-revision" ? dictionary.dg.eye.title : category.name,
    description: categoryId === "eye-revision" ? dictionary.dg.eye.lead : category.description,
    homeName: dictionary.site.name,
    crumbs: [
      { name: dictionary.nav[1].subLabel, path: "/service" },
      { name: category.name, path },
    ],
    extra: { specialty: "https://schema.org/PlasticSurgery", publisher: { "@id": schemaIds.organization } },
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      {categoryId === "eye-revision" ? (
        <EyeRevision locale={locale} dictionary={dictionary} />
      ) : (
        <CategorySummary locale={locale} dictionary={dictionary} category={category} />
      )}
    </>
  );
}

function CtaBox({ dictionary, heading }: { dictionary: Dictionary; heading: string }) {
  const { dg, site } = dictionary;
  return (
    <div className="cta-box">
      <div>
        <h2>{heading}</h2>
        <p>{dg.eye.cta.body}</p>
      </div>
      <div className="actions">
        <a className="btn btn--white" href={site.phoneHref}>{site.phone}</a>
        <a className="btn btn--naver" href="#">{dg.labels.naverBooking}</a>
      </div>
    </div>
  );
}

/** 눈재수술 상세. 레퍼런스 docs/reference/damgyeol/eye/revision.html 과 같은 구성이다. */
function EyeRevision({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { dg } = dictionary;
  const eye = dg.eye;
  const home = localizeHref(locale, "/");
  const eyeFaq = dictionary.faq.groups.find((group) => group.id === "eye")?.items ?? [];
  const chief = dg.doctors[0];

  return (
    <>
      <div className="page-head">
        <div className="container">
          <ol className="breadcrumb">
            <li><Link href={home}>{eye.crumbs[0]}</Link></li>
            <li><Link href={`${home}#care`}>{eye.crumbs[1]}</Link></li>
            <li aria-current="page">{eye.crumbs[2]}</li>
          </ol>
          <span className="eyebrow">{eye.eyebrow}</span>
          <h1>{eye.title}</h1>
          <p className="lead">{eye.lead}</p>
          <figure className="page-visual">
            <Img src="/images/dg/care-eye.webp" alt={dg.categoryAlts[0]} priority sizes="(min-width: 1248px) 1200px, 100vw" />
            <span className="ai-cap">{dg.labels.aiImage}</span>
          </figure>
          <p className="updated">{eye.updated}</p>
        </div>
      </div>

      <div className="container">
        <div className="article">
          <Toc label={eye.tocLabel} aria={eye.tocAria} items={eye.toc} />

          <div className="prose">
            <section id="answer">
              <h2>{eye.toc[0].label}</h2>
              <p className="answer"><Rich text={eye.answer} /></p>
              <div className="voice">
                <Img className="avatar" src={chief.image} alt={eye.voiceAlt} sizes="72px" />
                <div>
                  <p>{eye.voice}</p>
                  <cite>{eye.voiceCite}</cite>
                </div>
              </div>
            </section>

            <section id="cases">
              <h2>{eye.toc[1].label}</h2>
              <p>{eye.cases.intro}</p>
              <div className="cond-list">
                {eye.cases.items.map((item) => (
                  <div className="cond" key={item.title}>
                    <h3>
                      {item.title}
                      {item.sub ? <small>{item.sub}</small> : null}
                    </h3>
                    <div>
                      <p>{item.body}</p>
                      <p className="how">{eye.cases.howLabel}: {item.how}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="timing">
              <h2>{eye.toc[2].label}</h2>
              <p>{eye.timing.body}</p>
              <div className="table-wrap">
                <table className="table">
                  <caption>{eye.timing.caption}</caption>
                  <thead>
                    <tr>{eye.timing.head.map((cell) => <th key={cell}>{cell}</th>)}</tr>
                  </thead>
                  <tbody>
                    {eye.timing.rows.map(([head, ...cells]) => (
                      <tr key={head}>
                        <th>{head}</th>
                        {cells.map((cell) => <td key={cell}>{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="process">
              <h2>{eye.toc[3].label}</h2>
              <div className="table-wrap">
                <table className="table">
                  <caption>{eye.process.caption}</caption>
                  <tbody>
                    {eye.process.rows.map(([head, cell]) => (
                      <tr key={head}>
                        <th>{head}</th>
                        <td>{cell}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h3>{eye.process.recovery}</h3>
              <ol className="timeline">
                {eye.process.timeline.map(([when, what]) => (
                  <li key={when}>
                    <strong>{when}</strong>
                    <span>{what}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section id="cost">
              <h2>{eye.toc[4].label}</h2>
              <p>{eye.cost.body}</p>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>{eye.cost.head.map((cell) => <th key={cell}>{cell}</th>)}</tr>
                  </thead>
                  <tbody>
                    {eye.cost.rows.map(([head, ...cells]) => (
                      <tr key={head}>
                        <th>{head}</th>
                        {cells.map((cell, index) => <td key={index}>{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                  <caption>{eye.cost.caption}</caption>
                </table>
              </div>
            </section>

            <section id="limits">
              <h2>{eye.toc[5].label}</h2>
              <div className="limits">
                <h3>{eye.limits.whyTitle}</h3>
                <p>{eye.limits.whyBody}</p>
                <h3>{eye.limits.risksTitle}</h3>
                <ul className="dash">
                  {eye.limits.risks.map((risk) => <li key={risk}>{risk}</li>)}
                </ul>
                <h3>{eye.limits.pageTitle}</h3>
                <p>{eye.limits.pageBody}</p>
              </div>
            </section>

            <section id="doctor">
              <h2>{eye.toc[6].label}</h2>
              <div className="doctor-inline">
                <figure className="portrait">
                  <Img src={chief.image} alt={eye.doctor.alt} sizes="160px" />
                  <span className="ai-cap">{dg.labels.aiShort}</span>
                </figure>
                <div>
                  <span className="badge">{eye.doctor.badge}</span>
                  <h3>{eye.doctor.name}</h3>
                  <p>{eye.doctor.body}</p>
                  <ul>{eye.doctor.list.map((item) => <li key={item}>{item}</li>)}</ul>
                  <p style={{ marginTop: 12 }}>
                    <Link className="link-more" href={`${localizeHref(locale, "/about/doctors")}#${chief.id}`}>{dg.labels.careerAll}</Link>
                  </p>
                </div>
              </div>
            </section>

            <section id="faq">
              <h2>{eye.toc[7].label}</h2>
              <Faq items={eyeFaq} />
            </section>

            <section id="reserve">
              <CtaBox dictionary={dictionary} heading={eye.cta.heading} />
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

/** 상세 페이지가 아직 없는 시술. 레퍼런스에서 "준비 중"인 카드에 해당한다. */
function CategorySummary({
  locale,
  dictionary,
  category,
}: {
  locale: Locale;
  dictionary: Dictionary;
  category: Dictionary["categories"][number];
}) {
  const { dg } = dictionary;
  const home = localizeHref(locale, "/");
  const index = dictionary.categories.findIndex((item) => item.id === category.id);
  return (
    <>
      <div className="page-head">
        <div className="container">
          <ol className="breadcrumb">
            <li><Link href={home}>{dg.labels.home}</Link></li>
            <li><Link href={`${home}#care`}>{dg.labels.service}</Link></li>
            <li aria-current="page">{category.name}</li>
          </ol>
          <span className="eyebrow">{category.nameEn}</span>
          <h1>{category.name}</h1>
          <p className="lead">{category.description}</p>
          <figure className="page-visual">
            <Img src={category.image} alt={dg.categoryAlts[index]} priority sizes="(min-width: 1248px) 1200px, 100vw" />
            <span className="ai-cap">{dg.labels.aiImage}</span>
          </figure>
          {category.lead ? <p className="updated">{category.lead}</p> : null}
        </div>
      </div>
      <div className="container">
        <div className="page-body prose" style={{ maxWidth: 760 }}>
          {category.concerns.length ? (
            <ul className="dash" style={{ marginBottom: 32 }}>
              {category.concerns.map((concern) => <li key={concern}>{concern}</li>)}
            </ul>
          ) : null}
          <p style={{ marginBottom: 40 }}>{dg.eye.otherLead}</p>
          <CtaBox dictionary={dictionary} heading={dg.labels.consult} />
        </div>
      </div>
    </>
  );
}

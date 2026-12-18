import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Faq } from "@/components/dg/Faq";
import { Img } from "@/components/dg/Img";
import { QuickForm } from "@/components/dg/QuickForm";
import { TodayHours } from "@/components/dg/TodayHours";
import { isLocale, localeTags, localizeHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { absoluteUrl, pageMetadata, schemaIds, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return pageMetadata({ locale, path: "", title: dictionary.meta.title, description: dictionary.meta.description, dictionary });
}

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** 홈. 담결성형외과 레퍼런스(docs/reference/damgyeol/index.html)와 같은 순서와 마크업이다. */
const journeyImages = ["/images/dg/consult-hands.webp", "/images/dg/records.webp", "/images/dg/prep.webp", "/images/dg/recovery.webp"];

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = await getDictionary(locale);
  const { dg, site, categories, posts } = dictionary;
  const home = dg.home;
  const labels = dg.labels;
  const homeFaq = dictionary.faq.groups[0].items;
  const href = (path: string) => localizeHref(locale, path);
  const dateFormat = new Intl.DateTimeFormat(localeTags[locale], { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Seoul" });
  const formatDate = (date: string) => dateFormat.format(new Date(`${date}T00:00:00+09:00`)).replace(/\s/g, "").replace(/\.$/, "");

  const jsonLd = {
    "@graph": [
      {
        "@type": ["MedicalClinic", "MedicalBusiness"],
        "@id": schemaIds.organization,
        name: dg.site.legalName,
        alternateName: [site.name, site.nameEn],
        url: siteUrl,
        image: `${siteUrl}/images/dg/hero.webp`,
        telephone: "+82-2-000-0000",
        medicalSpecialty: "PlasticSurgery",
        address: { "@type": "PostalAddress", streetAddress: `${site.address}, ${site.addressDetail}`, addressLocality: "Gangnam-gu", addressRegion: "Seoul", addressCountry: "KR" },
        openingHoursSpecification: dg.hours
          .filter((row) => row.open)
          .map((row) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: row.days.split(" ").map((day) => dayNames[Number(day)]),
            opens: row.open,
            closes: row.close,
          })),
        availableService: categories.map((category) => ({ "@type": "MedicalProcedure", name: category.name, url: absoluteUrl(locale, category.href) })),
      },
      {
        "@type": "WebSite",
        "@id": schemaIds.website,
        url: siteUrl,
        name: site.name,
        publisher: { "@id": schemaIds.organization },
        inLanguage: ["ko", "en", "zh", "ja"],
      },
      {
        "@type": ["WebPage", "FAQPage"],
        "@id": schemaIds.page(locale, ""),
        url: absoluteUrl(locale, ""),
        name: dictionary.meta.title,
        inLanguage: locale,
        isPartOf: { "@id": schemaIds.website },
        about: { "@id": schemaIds.organization },
        mainEntity: homeFaq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* 1. 히어로: 전면 이미지 + 빠른 상담 바 */}
      <section className="hero-full">
        <Img src="/images/dg/hero.webp" alt={home.hero.alt} priority sizes="100vw" />
        <span className="ai-tag">{labels.aiImage}</span>
        <div className="container">
          <span className="en">{home.hero.en}</span>
          <h1>
            {home.hero.title[0]}
            <br />
            {home.hero.title[1]}
          </h1>
          <p className="lead">{home.hero.lead}</p>
          <p className="tagline" aria-hidden="true" lang="en">{home.hero.tagline}</p>
        </div>
        <QuickForm content={home.quick} options={categories.map((category) => category.name)} />
      </section>

      {/* 2. 시술 카드 2×2 */}
      <section className="section section--sub" id="care">
        <div className="container">
          <div className="section-head center">
            <span className="en">{home.care.en}</span>
            <h2>{home.care.heading}</h2>
            <p>{home.care.description}</p>
          </div>
          <div className="proc-grid">
            {categories.map((category, index) => (
              <Link className="proc" href={href(category.href)} key={category.id}>
                <figure>
                  <Img src={category.image} alt={dg.categoryAlts[index]} sizes="(min-width: 900px) 240px, 40vw" />
                  <span className="no">{String(index + 1).padStart(2, "0")}</span>
                </figure>
                <div className="body">
                  <span className="en">{category.nameEn}</span>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span className="more">{index === 0 ? labels.more : labels.soon}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 브랜드 문장 띠 */}
      <section className="brandline" aria-label={home.brandline.label}>
        <div className="container">
          <p className="big" lang="en">
            {home.brandline.big[0]}
            <em>{home.brandline.big[1]}</em>
            <br />
            {home.brandline.big[2].trim()}
          </p>
          <p>{home.brandline.text}</p>
        </div>
      </section>

      {/* 4. 수치 띠 */}
      <section className="stats" id="about">
        <Img src="/images/dg/stats-or.webp" alt="" sizes="100vw" />
        <div className="container">
          <h2>{home.stats.heading}</h2>
          <div className="stat-cards">
            {home.stats.items.map((item) => (
              <div className="stat-card" key={item.title}>
                <div className="n">
                  {item.n}
                  {item.unit ? <small>{item.unit}</small> : null}
                </div>
                <b>{item.title}</b>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 큰 영문 문장 + 약속 4개 */}
      <section className="section section--sub" style={{ paddingTop: 0 }}>
        <div className="ghost container" aria-hidden="true">
          <p lang="en">
            {home.ghost[0]}
            <span>{home.ghost[1]}</span>
          </p>
        </div>
        <div className="container">
          <div className="section-head center">
            <span className="en">{home.promises.en}</span>
            <h2>{home.promises.heading}</h2>
          </div>
          <div className="promise-grid">
            {home.promises.items.map((item, index) => (
              <article className="promise" key={item.en}>
                <div className="circle">{String(index + 1).padStart(2, "0")}</div>
                <span className="en">{item.en}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5-1. 상담부터 회복까지 사진 */}
      <section className="section" aria-labelledby="journey-title">
        <div className="container">
          <div className="section-head center">
            <span className="en">{home.journey.en}</span>
            <h2 id="journey-title">{home.journey.heading}</h2>
            <p>{home.journey.body}</p>
          </div>
          <ol className="journey">
            {home.journey.steps.map((step, index) => (
              <li key={step.title}>
                <figure>
                  <Img src={journeyImages[index]} alt={step.alt} sizes="(max-width: 900px) 50vw, 25vw" />
                  <span className="ai-cap">{index === 0 ? home.journey.stockTag : home.journey.aiTag}</span>
                </figure>
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. 의료진 */}
      <section className="section" id="doctors">
        <div className="container">
          <div className="section-head center">
            <span className="en">{home.team.en}</span>
            <h2>{home.team.heading}</h2>
            <p>{home.team.description}</p>
          </div>
          <div className="team">
            {dg.doctors.map((doctor) => (
              <article className="member" key={doctor.id}>
                <figure>
                  <Img src={doctor.image} alt={doctor.alt} sizes="320px" />
                  <span className="ai-cap">{labels.aiExample}</span>
                </figure>
                <p className="role">
                  {doctor.role} · {doctor.credential}
                </p>
                <h3>{doctor.name}</h3>
                <p className="spec">{doctor.specialty}</p>
                <Link href={`${href("/about/doctors")}#${doctor.id}`}>{labels.profile} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 칼럼 */}
      <section className="section section--sub">
        <div className="container">
          <div className="section-head center">
            <span className="en">{home.columns.en}</span>
            <h2>{home.columns.heading}</h2>
            <p>{home.columns.description}</p>
          </div>
          <ul className="column-list" style={{ maxWidth: 1000, margin: "0 auto" }}>
            {posts.map((post) => (
              <li key={post.id}>
                <Link href={href(post.href)}>
                  <span className="cat">{post.category}</span>
                  <span className="title">{post.title}</span>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. 잠긴 전후 사진 */}
      <section className="section" id="reviews">
        <div className="container">
          <div className="section-head center">
            <span className="en">{home.reviews.en}</span>
            <h2>{home.reviews.heading}</h2>
            <p>{home.reviews.description}</p>
          </div>
          <div className="locked-grid" aria-hidden="true">
            <div></div>
            <div></div>
            <div></div>
          </div>
          <div className="lockbox">
            <h3>{home.reviews.lockTitle}</h3>
            <p>{home.reviews.lockBody}</p>
            <a className="btn btn--primary btn--sm" href="#reviews">{home.reviews.login}</a>
            <p className="micro">{home.reviews.legal}</p>
          </div>
        </div>
      </section>

      {/* 9. 무드보드 */}
      <section className="section section--sub" style={{ paddingTop: 72 }}>
        <div className="container">
          <div className="section-head center">
            <span className="en">{home.mood.en}</span>
            <h2>{home.mood.heading}</h2>
          </div>
          <div className="mood">
            <figure className="tall">
              <Img src="/images/dg/hero.webp" alt={home.mood.alts[0]} style={{ objectPosition: "82% 50%" }} sizes="320px" />
            </figure>
            <figure>
              <Img src="/images/dg/consult-room.webp" alt={home.mood.alts[1]} sizes="320px" />
            </figure>
            <figure className="word" lang="en">
              {home.mood.word.map((word, index) => (
                <span key={word}>
                  {word}
                  {index < home.mood.word.length - 1 ? <br /> : null}
                </span>
              ))}
            </figure>
            <figure>
              <Img src="/images/dg/care-first.webp" alt={home.mood.alts[2]} sizes="320px" />
            </figure>
            <figure>
              <Img src="/images/dg/care-nose.webp" alt={home.mood.alts[3]} sizes="320px" />
            </figure>
          </div>
          <p className="micro center" style={{ marginTop: 16 }}>{home.mood.note}</p>
        </div>
      </section>

      {/* 10. 글 정보 영역 */}
      <section className="section info" id="visit">
        <div className="container">
          <div className="lead-block">
            <span className="en">{home.info.en}</span>
            <h2>{home.info.heading}</h2>
            <p>{home.info.body}</p>
          </div>

          <div className="info-sec">
            <span className="en">{home.info.proc.en}</span>
            <h3>{home.info.proc.heading}</h3>
            <div className="info-cols">
              {home.info.proc.items.map((item) => (
                <div key={item.en}>
                  <span className="en">{item.en}</span>
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="info-sec">
            <span className="en">{home.info.team.en}</span>
            <h3>{home.info.team.heading}</h3>
            <ul className="info-list">
              {dg.doctors.map((doctor) => (
                <li key={doctor.id}>
                  <b>
                    {doctor.role} {doctor.name} · {doctor.credential}
                  </b>
                  : {doctor.summary}
                </li>
              ))}
            </ul>
          </div>

          <div className="info-sec">
            <span className="en">{home.info.safety.en}</span>
            <h3>{home.info.safety.heading}</h3>
            <ul className="info-list">
              {home.info.safety.items.map((item) => (
                <li key={item.term}>
                  <b>{item.term}</b>: {item.body}
                </li>
              ))}
            </ul>
          </div>

          <div className="info-sec">
            <span className="en">{home.info.guide.en}</span>
            <h3>{home.info.guide.heading}</h3>
            <div className="guide-grid">
              {home.info.guide.items.map((item) => (
                <Link key={item.title} href={href(item.href)}>
                  <b>{item.title}</b>
                  <span>{item.body}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="info-sec">
            <span className="en">{home.info.faq.en}</span>
            <h3>{home.info.faq.heading}</h3>
            <Faq items={homeFaq} />
          </div>

          <div className="info-sec">
            <span className="en">{home.info.visit.en}</span>
            <h3>{home.info.visit.heading}</h3>
            <figure className="visit-photo">
              <Img src="/images/dg/lounge.webp" alt={home.journey.loungeAlt} sizes="(max-width: 900px) 100vw, 1100px" />
              <span className="ai-cap">{home.journey.aiTag}</span>
            </figure>
            <TodayHours rows={dg.hours} labels={dg.today} initial={home.info.visit.today} caption={home.info.visit.caption} />
            <dl className="visit-info">
              <div>
                <dt>{home.info.visit.terms.name}</dt>
                <dd>
                  {dg.site.legalName} ({site.nameEn})
                </dd>
              </div>
              <div>
                <dt>{home.info.visit.terms.fields}</dt>
                <dd>{home.info.visit.fields}</dd>
              </div>
              <div>
                <dt>{home.info.visit.terms.location}</dt>
                <dd>
                  {site.address}, {site.addressDetail} · {dg.site.transit}
                </dd>
              </div>
              <div>
                <dt>{home.info.visit.terms.booking}</dt>
                <dd>{home.info.visit.booking}</dd>
              </div>
              <div>
                <dt>{home.info.visit.terms.parking}</dt>
                <dd>{site.parking}</dd>
              </div>
              <div>
                <dt>{home.info.visit.terms.lunch}</dt>
                <dd>{dg.site.lunch}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

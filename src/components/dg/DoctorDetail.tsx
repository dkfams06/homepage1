import type { Dictionary } from "@/i18n/dictionaries";
import { Img } from "./Img";

type Doctor = Dictionary["dg"]["doctors"][number];

/** 의료진 페이지의 한 사람 블록: 세로 사진 + 소개 + 이력 표. */
export function DoctorDetail({
  doctor,
  page,
  aiExample,
  as: Heading = "h2",
}: {
  doctor: Doctor;
  page: Dictionary["dg"]["doctorsPage"];
  aiExample: string;
  as?: "h1" | "h2";
}) {
  const rows: [string, string[] | string][] = [
    [page.terms.fields, doctor.fields],
    [page.terms.education, doctor.education],
    [page.terms.training, doctor.training],
    [page.terms.career, doctor.career],
    [page.terms.society, doctor.society],
  ];
  return (
    <article className="doctor-detail" id={doctor.id}>
      <figure className="portrait">
        <Img src={doctor.image} alt={doctor.alt} sizes="(min-width: 900px) 420px, 100vw" />
        <span className="ai-cap">{aiExample}</span>
      </figure>
      <div>
        <p className="mute">{doctor.role}</p>
        <Heading>
          {doctor.name} <small>{doctor.credential}</small>
        </Heading>
        <span className="badge">{page.badge}</span>
        <div className="intro">
          {doctor.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="cv">
          {rows.map(([term, value]) => (
            <div key={term} style={{ display: "contents" }}>
              <dt>{term}</dt>
              <dd>
                {Array.isArray(value) ? (
                  <ul>
                    {value.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

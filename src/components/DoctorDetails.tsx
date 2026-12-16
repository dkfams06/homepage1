import type { Dictionary } from "@/i18n/dictionaries";
import { profileFields } from "@/content/medical-team";

export function DoctorDetails({ doctor, content, headingLevel = 2 }: {
  doctor: Dictionary["doctors"][number];
  content: Dictionary["aboutMedical"];
  /** 의료진 상세 페이지에서는 이름이 페이지 제목(H1)이다. */
  headingLevel?: 1 | 2;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <div className="min-w-0">
      <Heading className="text-title2 sm:text-display3">{doctor.name}</Heading>
      <p className="mt-3 text-label1 text-brand">{doctor.role}</p>
      {doctor.philosophy ? (
        <p className="mt-6 max-w-[50ch] border-l-2 border-brand pl-4 text-body1-reading">{doctor.philosophy}</p>
      ) : null}
      {doctor.specialties.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {doctor.specialties.map(item => <li key={item} className="border border-line px-3 py-1 text-label1">{item}</li>)}
        </ul>
      )}
      <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
        {profileFields.filter(field => doctor[field].length > 0).map(field => (
          <div key={field} className="border-t border-line py-6">
            <h3 className="text-headline1">{content[field]}</h3>
            <ul className="mt-3 space-y-2 text-label1 text-ink-muted">
              {doctor[field].map((item, index) => (
                <li key={index} className="break-words">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

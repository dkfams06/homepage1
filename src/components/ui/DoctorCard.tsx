import Image from "next/image";

export type DoctorCardProps = {
  role: string;
  name: string;
  credential: string;
  specialty: string;
  career?: string[];
  image?: { src: string; alt: string };
};

/**
 * 의료진 카드. 사진은 실제 촬영본이 있을 때만 받는다(AGENTS.md 2. 사진).
 * 사진이 없으면 글만으로 된 카드로 그린다.
 */
export function DoctorCard({ role, name, credential, specialty, career = [], image }: DoctorCardProps) {
  return (
    <article className="flex h-full flex-col border border-line bg-surface">
      {image ? (
        <div className="relative aspect-[4/5] bg-bg-alt">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
        </div>
      ) : null}
      <div className={`flex flex-1 flex-col gap-4 p-6 md:p-7 ${image ? "" : "border-t-4 border-brand"}`}>
        <p className="text-label1 font-semibold text-brand">{specialty}</p>
        <div className="flex flex-col gap-1">
          <p className="text-label1 text-ink-muted">{role}</p>
          <h3 className="text-title3 font-bold">{name}</h3>
          <p className="text-label1 text-ink-muted">{credential}</p>
        </div>
        {career.length ? (
          <ul className="mt-auto flex flex-col gap-1.5 border-t border-line pt-4 text-label1-reading text-ink-muted">
            {career.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

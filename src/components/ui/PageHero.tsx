import { AssetImage } from "./AssetImage";
import { Container } from "./Section";
import { Reveal } from "./Reveal";

export function PageHero({
  heading,
  description,
  image,
}: {
  heading: string | string[];
  description?: string;
  image?: { src: string; alt: string; ratio?: string };
}) {
  const lines = Array.isArray(heading) ? heading : [heading];

  return (
    <section className="bg-bg-alt pt-32 pb-20 md:pt-40 md:pb-28">
      <Container>
        <div
          className={
            image
              ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.72fr)] lg:gap-20"
              : "max-w-3xl"
          }
        >
          <Reveal className="flex flex-col gap-6">
            <h1 className="text-display3 font-bold text-balance sm:text-display2 lg:text-display1">
              {lines.map((line) => (
                <span key={line} className="block">
                  {line}{" "}
                </span>
              ))}
            </h1>
            {description ? (
              <p className="max-w-[52ch] text-body2-reading text-ink-muted md:text-body1-reading">
                {description}
              </p>
            ) : null}
          </Reveal>

          {image ? (
            <Reveal delay={100}>
              <AssetImage
                src={image.src}
                alt={image.alt}
                ratio={image.ratio ?? "4/5"}
                sizes="(min-width: 1024px) 36vw, 100vw"
              />
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";

const sizes: Record<string, [number, number]> = {
  "hero.webp": [2400, 1350],
  "stats-or.webp": [2000, 857],
  "doctor-han.webp": [900, 1125],
  "doctor-seo.webp": [900, 1125],
  "consult-hands.webp": [889, 667],
};

/** public/images/dg 사진. 크기는 원본 비율을 그대로 쓰고, 화면 배치는 dg.css가 정한다. */
export function Img({
  src,
  alt,
  priority,
  className,
  style,
  sizes: sizeHint = "(min-width: 1024px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  sizes?: string;
}) {
  const [width, height] = sizes[src.split("/").pop() ?? ""] ?? [1200, 900];
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={className}
      style={style}
      sizes={sizeHint}
    />
  );
}

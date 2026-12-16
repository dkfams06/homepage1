export type FeatureItem = { title: string; body?: string };

/**
 * 특징·안전 항목 목록.
 * ordered는 상담 절차처럼 실제 순서가 있을 때만 켠다(AGENTS.md 5. 번호 규칙).
 */
export function FeatureList({
  items,
  ordered = false,
  columns = 3,
  onDeep = false,
}: {
  items: FeatureItem[];
  ordered?: boolean;
  columns?: 2 | 3;
  onDeep?: boolean;
}) {
  if (!items.length) return null;
  const List = ordered ? "ol" : "ul";
  const grid = columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  const lineColor = onDeep ? "border-on-deep/25" : "border-line";
  const bodyColor = onDeep ? "text-on-deep-muted" : "text-ink-muted";
  return (
    <List className={`grid gap-x-8 gap-y-2 ${grid}`}>
      {items.map((item, index) => (
        <li key={item.title} className={`flex gap-4 border-t py-6 ${lineColor}`}>
          {ordered ? (
            <span aria-hidden="true" className={`font-label text-heading2 ${onDeep ? "text-on-deep-muted" : "text-brand"}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          <div className="flex flex-col gap-2">
            <h3 className="text-headline1">{item.title}</h3>
            {item.body ? <p className={`text-body2-reading ${bodyColor}`}>{item.body}</p> : null}
          </div>
        </li>
      ))}
    </List>
  );
}

export type InfoRow = { term: string; detail: string | string[] };

/**
 * 정보표 — 진료시간, 주소, 교통처럼 항목과 값이 짝을 이루는 정보.
 * 값이 빈 행은 숨긴다(AGENTS.md 1. 실재).
 */
export function InfoTable({ rows, className = "" }: { rows: InfoRow[]; className?: string }) {
  const filled = rows.filter((row) => (Array.isArray(row.detail) ? row.detail.length > 0 : row.detail));
  if (!filled.length) return null;
  return (
    <dl className={`border-t border-ink ${className}`}>
      {filled.map((row) => (
        <div key={row.term} className="grid gap-1 border-b border-line py-4 sm:grid-cols-4 sm:gap-6">
          <dt className="text-label1 font-semibold text-ink">{row.term}</dt>
          <dd className="text-body2-reading text-ink-muted sm:col-span-3">
            {Array.isArray(row.detail) ? (
              <ul className="flex flex-col gap-1">
                {row.detail.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ) : (
              row.detail
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

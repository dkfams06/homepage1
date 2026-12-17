"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

type Row = Dictionary["dg"]["hours"][number];

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

/** 오늘 진료 상태와 요일별 진료시간 표. 서울 시간 기준으로 오늘 줄을 강조한다. */
export function TodayHours({
  rows,
  labels,
  initial,
  caption,
}: {
  rows: Row[];
  labels: Dictionary["dg"]["today"];
  initial: string;
  caption: string;
}) {
  const [state, setState] = useState<{ day: number | null; status: "unknown" | "open" | "closed"; label: string }>({
    day: null,
    status: "unknown",
    label: initial,
  });

  useEffect(() => {
    const seoul = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
    const day = seoul.getDay();
    const row = rows.find((item) => item.days.split(" ").includes(String(day)));
    const now = seoul.getHours() * 60 + seoul.getMinutes();
    let next: { status: "open" | "closed"; label: string };
    if (!row?.open) next = { status: "closed", label: labels.closed };
    else if (now < toMinutes(row.open)) next = { status: "closed", label: labels.opensAt.replace("{time}", row.open) };
    else if (now < toMinutes(row.close)) next = { status: "open", label: labels.openNow.replace("{time}", row.close) };
    else next = { status: "closed", label: labels.ended };
    // 서버 렌더와 맞추기 위해 첫 화면은 안내 문구로 두고, 브라우저에서 오늘 상태로 바꾼다.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ day, ...next });
  }, [rows, labels]);

  return (
    <>
      <p className="today" data-state={state.status} aria-live="polite">
        <span className="dot" aria-hidden="true"></span>
        <span className="label">{state.label}</span>
      </p>
      <table className="hours" style={{ marginBottom: 28 }}>
        <caption className="skip">{caption}</caption>
        <tbody>
          {rows.map((row) => (
            <tr key={row.days} className={state.day !== null && row.days.split(" ").includes(String(state.day)) ? "is-today" : undefined}>
              <th scope="row">{row.label}</th>
              <td>{row.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

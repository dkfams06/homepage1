"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

/** 히어로 하단 빠른 상담 바. 시연용이라 입력 내용을 저장하거나 보내지 않는다. */
export function QuickForm({ content, options }: { content: Dictionary["dg"]["home"]["quick"]; options: string[] }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="quick" id="consult">
      {sent ? <p className="demo" role="status">{content.demo}</p> : null}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <strong>
          {content.title}
          <small>{content.note}</small>
        </strong>
        <select aria-label={content.interestLabel} defaultValue="">
          <option value="">{content.interest}</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <input type="text" placeholder={content.name} aria-label={content.name} autoComplete="off" />
        <input type="tel" placeholder={content.phone} aria-label={content.phone} autoComplete="off" />
        <select aria-label={content.timeLabel} defaultValue={content.times[0]}>
          {content.times.map((time) => (
            <option key={time}>{time}</option>
          ))}
        </select>
        <label className="agree">
          <input type="checkbox" /> {content.agree}
        </label>
        <button type="submit">{content.submit}</button>
      </form>
    </div>
  );
}
